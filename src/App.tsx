import { Provider } from "react-redux";
import { BrowserRouter, useLocation } from "react-router-dom";
import { store } from "./app/store";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppRoutes } from "./routes/AppRoutes";
import { Toaster } from "./components/ui/sonner";
import { AppInitializer } from "./components/AppInitializer";
import { useEnterAsTab } from "../src/hooks/useEnterAsTab.tsx";
import { AIAssistant } from "./components/AIAssistant";
import MobileApp from "./MobileApp";
import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Smartphone, Monitor } from "lucide-react";
import "./styles/globals.css";

function MobileViewToggle({
	isMobileView,
	setIsMobileView,
}: {
	isMobileView: boolean;
	setIsMobileView: (value: boolean) => void;
}) {
	const location = useLocation();

	// Only show on login-related pages
	const isLoginPage =
		location.pathname === "/login" ||
		location.pathname === "/select-company" ||
		location.pathname === "/select-division";

	if (!isLoginPage) return null;

	return (
		<div className="fixed top-4 right-4 z-[9999]">
			<Button
				onClick={() => setIsMobileView(!isMobileView)}
				className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 shadow-lg"
				size="sm">
				{isMobileView ? (
					<>
						<Monitor className="h-4 w-4 mr-2" />
						Desktop View
					</>
				) : (
					<>
						<Smartphone className="h-4 w-4 mr-2" />
						Mobile View
					</>
				)}
			</Button>
		</div>
	);
}

function AppContent() {
	const [isMobileView, setIsMobileView] = useState(false);

	// Enable Enter key as Tab globally for fast data entry
	// Properly configured to avoid conflicts with autocomplete, textareas, and form submission
	useEnterAsTab({
		containerSelector: "body",
		enabled: true,
		excludeElements: ["TEXTAREA", "BUTTON"],
		excludeClasses: ["no-enter-tab"],
	});

	return (
		<>
			{isMobileView ? (
				<div className="max-w-md mx-auto h-screen overflow-hidden border-x border-gray-300 shadow-2xl">
					<MobileApp />
				</div>
			) : (
				<BrowserRouter>
					{/* View Toggle Button - Only visible on login pages */}
					<MobileViewToggle
						isMobileView={isMobileView}
						setIsMobileView={setIsMobileView}
					/>
					<AppRoutes />
					<Toaster position="top-right" richColors />
					{/* AI Assistant - Floating globally available */}
					<AIAssistant />
				</BrowserRouter>
			)}
		</>
	);
}

export default function App() {
	return (
		<ErrorBoundary>
			<Provider store={store}>
				<AppInitializer>
					<AppContent />
				</AppInitializer>
			</Provider>
		</ErrorBoundary>
	);
}