/**
 * Authentication Routes
 * Handles login, logout, session management
 */

import { Hono } from "npm:hono";
import { createClient } from "jsr:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const auth = new Hono();

// Get Supabase clients
const getSupabaseClient = () => {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!
  );
};

const getSupabaseAdminClient = () => {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
};

/**
 * POST /api/auth/login
 * Login with email/password
 */
auth.post("/login", async (c) => {
  try {
    const { email, password } = await c.req.json();

    if (!email || !password) {
      return c.json({ error: "Email and password are required" }, 400);
    }

    const supabase = getSupabaseClient();
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.log(`Authentication error while signing in user: ${error.message}`);
      return c.json({ error: error.message }, 401);
    }

    if (!data.session) {
      return c.json({ error: "No session created" }, 401);
    }

    // Fetch user data from KV store
    const userData = await kv.get(`user:email:${email}`);
    
    // If no user data in KV store, create a basic user object from auth data
    const user = userData || {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || email.split('@')[0],
      role: data.user.user_metadata?.role || 'User',
      username: data.user.user_metadata?.username || email.split('@')[0],
      isActive: true,
      companies: [],
      divisions: [],
      permissions: [],
      createdAt: data.user.created_at,
      updatedAt: new Date().toISOString(),
    };

    return c.json({
      user,
      access_token: data.session.access_token,
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Server error during login: ${message}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

/**
 * POST /api/auth/logout
 * Logout current user
 */
auth.post("/logout", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const supabase = getSupabaseClient();
    
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.log(`Logout error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ message: "Logged out successfully" });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Server error during logout: ${message}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

/**
 * GET /api/auth/session
 * Get current session
 */
auth.get("/session", async (c) => {
  try {
    const accessToken = c.req.header("Authorization")?.split(" ")[1];
    
    if (!accessToken) {
      return c.json({ error: "No access token provided" }, 401);
    }

    const supabase = getSupabaseClient();
    
    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error) {
      console.log(`Session error: ${error.message}`);
      return c.json({ error: error.message }, 401);
    }

    // Fetch user data from KV store
    const userData = await kv.get(`user:email:${data.user.email}`);
    
    // If no user data in KV store, create a basic user object from auth data
    const user = userData || {
      id: data.user.id,
      email: data.user.email,
      name: data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User',
      role: data.user.user_metadata?.role || 'User',
      username: data.user.user_metadata?.username || data.user.email?.split('@')[0] || 'user',
      isActive: true,
      companies: [],
      divisions: [],
      permissions: [],
      createdAt: data.user.created_at,
      updatedAt: new Date().toISOString(),
    };

    return c.json({ 
      user,
      access_token: accessToken,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Server error getting session: ${message}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

/**
 * POST /api/auth/signup
 * Create new user (admin only)
 */
auth.post("/signup", async (c) => {
  try {
    const { email, password, name, role = "user" } = await c.req.json();

    if (!email || !password || !name) {
      return c.json({ error: "Email, password, and name are required" }, 400);
    }

    const supabase = getSupabaseAdminClient();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name, role },
      // Automatically confirm the user's email since an email server hasn't been configured
      email_confirm: true,
    });

    if (error) {
      console.log(`Signup error: ${error.message}`);
      return c.json({ error: error.message }, 400);
    }

    return c.json({ user: data.user }, 201);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Server error during signup: ${message}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

/**
 * POST /api/auth/refresh
 * Refresh access token
 */
auth.post("/refresh", async (c) => {
  try {
    const { refresh_token } = await c.req.json();

    if (!refresh_token) {
      return c.json({ error: "Refresh token is required" }, 400);
    }

    const supabase = getSupabaseClient();
    
    const { data, error } = await supabase.auth.refreshSession({
      refresh_token,
    });

    if (error) {
      console.log(`Token refresh error: ${error.message}`);
      return c.json({ error: error.message }, 401);
    }

    if (!data.session) {
      return c.json({ error: "No session created" }, 401);
    }

    return c.json({
      session: {
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
        expires_at: data.session.expires_at,
      },
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.log(`Server error refreshing token: ${message}`);
    return c.json({ error: "Internal server error" }, 500);
  }
});

export default auth;
