import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { City, CityFormData } from "../types/cityTypes";
import {
	createAuthBaseQuery,
	transformItemResponse,
	transformListResponse,
} from "../../../services/apiUtils";

export const citiesApi = createApi({
	reducerPath: "citiesApi",
	// baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
	baseQuery: createAuthBaseQuery(),
	tagTypes: ["City"],
	endpoints: (builder) => ({
		getCities: builder.query<City[], void>({
			// queryFn: async () => {
			//   // Mock data for now
			//   const cities: City[] = [
			//     { id: '1', code: 'MUM', name: 'Mumbai', state: 'Maharashtra', country: 'India', pincode: '400001', isActive: true },
			//     { id: '2', code: 'DEL', name: 'Delhi', state: 'Delhi', country: 'India', pincode: '110001', isActive: true },
			//     { id: '3', code: 'BLR', name: 'Bangalore', state: 'Karnataka', country: 'India', pincode: '560001', isActive: true },
			//     { id: '4', code: 'HYD', name: 'Hyderabad', state: 'Telangana', country: 'India', pincode: '500001', isActive: true },
			//     { id: '5', code: 'CHN', name: 'Chennai', state: 'Tamil Nadu', country: 'India', pincode: '600001', isActive: true },
			//     { id: '6', code: 'KOL', name: 'Kolkata', state: 'West Bengal', country: 'India', pincode: '700001', isActive: true },
			//     { id: '7', code: 'PUN', name: 'Pune', state: 'Maharashtra', country: 'India', pincode: '411001', isActive: true },
			//     { id: '8', code: 'AHM', name: 'Ahmedabad', state: 'Gujarat', country: 'India', pincode: '380001', isActive: true },
			//     { id: '9', code: 'SUR', name: 'Surat', state: 'Gujarat', country: 'India', pincode: '395001', isActive: true },
			//     { id: '10', code: 'JAI', name: 'Jaipur', state: 'Rajasthan', country: 'India', pincode: '302001', isActive: true },
			//     { id: '11', code: 'LKO', name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', pincode: '226001', isActive: true },
			//     { id: '12', code: 'KAN', name: 'Kanpur', state: 'Uttar Pradesh', country: 'India', pincode: '208001', isActive: true },
			//     { id: '13', code: 'NAG', name: 'Nagpur', state: 'Maharashtra', country: 'India', pincode: '440001', isActive: true },
			//     { id: '14', code: 'IND', name: 'Indore', state: 'Madhya Pradesh', country: 'India', pincode: '452001', isActive: true },
			//     { id: '15', code: 'BHP', name: 'Bhopal', state: 'Madhya Pradesh', country: 'India', pincode: '462001', isActive: true },
			//     { id: '16', code: 'VIS', name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', pincode: '530001', isActive: true },
			//     { id: '17', code: 'PAT', name: 'Patna', state: 'Bihar', country: 'India', pincode: '800001', isActive: true },
			//     { id: '18', code: 'VAD', name: 'Vadodara', state: 'Gujarat', country: 'India', pincode: '390001', isActive: true },
			//     { id: '19', code: 'GAZ', name: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', pincode: '201001', isActive: true },
			//     { id: '20', code: 'LUD', name: 'Ludhiana', state: 'Punjab', country: 'India', pincode: '141001', isActive: true },
			//     { id: '21', code: 'AGR', name: 'Agra', state: 'Uttar Pradesh', country: 'India', pincode: '282001', isActive: true },
			//     { id: '22', code: 'NAS', name: 'Nashik', state: 'Maharashtra', country: 'India', pincode: '422001', isActive: true },
			//     { id: '23', code: 'RAJ', name: 'Rajkot', state: 'Gujarat', country: 'India', pincode: '360001', isActive: true },
			//     { id: '24', code: 'KOC', name: 'Kochi', state: 'Kerala', country: 'India', pincode: '682001', isActive: true },
			//     { id: '25', code: 'COI', name: 'Coimbatore', state: 'Tamil Nadu', country: 'India', pincode: '641001', isActive: true },
			//     { id: '26', code: 'VIJ', name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', pincode: '520001', isActive: true },
			//     { id: '27', code: 'MAD', name: 'Madurai', state: 'Tamil Nadu', country: 'India', pincode: '625001', isActive: true },
			//     { id: '28', code: 'GUW', name: 'Guwahati', state: 'Assam', country: 'India', pincode: '781001', isActive: true },
			//     { id: '29', code: 'CHA', name: 'Chandigarh', state: 'Chandigarh', country: 'India', pincode: '160001', isActive: true },
			//     { id: '30', code: 'NOI', name: 'Noida', state: 'Uttar Pradesh', country: 'India', pincode: '201301', isActive: true },
			//   ];
			//   return { data: cities };
			// },

			query: () => "/cities",
			transformResponse: transformListResponse,
			providesTags: ["City"],
		}),

		getCityById: builder.query<City, string>({
			// queryFn: async (id) => {
			//   const cities: City[] = [
			//     { id: '1', code: 'MUM', name: 'Mumbai', state: 'Maharashtra', country: 'India', pincode: '400001', isActive: true },
			//     { id: '2', code: 'DEL', name: 'Delhi', state: 'Delhi', country: 'India', pincode: '110001', isActive: true },
			//     { id: '3', code: 'BLR', name: 'Bangalore', state: 'Karnataka', country: 'India', pincode: '560001', isActive: true },
			//     { id: '4', code: 'HYD', name: 'Hyderabad', state: 'Telangana', country: 'India', pincode: '500001', isActive: true },
			//     { id: '5', code: 'CHN', name: 'Chennai', state: 'Tamil Nadu', country: 'India', pincode: '600001', isActive: true },
			//     { id: '6', code: 'KOL', name: 'Kolkata', state: 'West Bengal', country: 'India', pincode: '700001', isActive: true },
			//     { id: '7', code: 'PUN', name: 'Pune', state: 'Maharashtra', country: 'India', pincode: '411001', isActive: true },
			//     { id: '8', code: 'AHM', name: 'Ahmedabad', state: 'Gujarat', country: 'India', pincode: '380001', isActive: true },
			//     { id: '9', code: 'SUR', name: 'Surat', state: 'Gujarat', country: 'India', pincode: '395001', isActive: true },
			//     { id: '10', code: 'JAI', name: 'Jaipur', state: 'Rajasthan', country: 'India', pincode: '302001', isActive: true },
			//     { id: '11', code: 'LKO', name: 'Lucknow', state: 'Uttar Pradesh', country: 'India', pincode: '226001', isActive: true },
			//     { id: '12', code: 'KAN', name: 'Kanpur', state: 'Uttar Pradesh', country: 'India', pincode: '208001', isActive: true },
			//     { id: '13', code: 'NAG', name: 'Nagpur', state: 'Maharashtra', country: 'India', pincode: '440001', isActive: true },
			//     { id: '14', code: 'IND', name: 'Indore', state: 'Madhya Pradesh', country: 'India', pincode: '452001', isActive: true },
			//     { id: '15', code: 'BHP', name: 'Bhopal', state: 'Madhya Pradesh', country: 'India', pincode: '462001', isActive: true },
			//     { id: '16', code: 'VIS', name: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', pincode: '530001', isActive: true },
			//     { id: '17', code: 'PAT', name: 'Patna', state: 'Bihar', country: 'India', pincode: '800001', isActive: true },
			//     { id: '18', code: 'VAD', name: 'Vadodara', state: 'Gujarat', country: 'India', pincode: '390001', isActive: true },
			//     { id: '19', code: 'GAZ', name: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', pincode: '201001', isActive: true },
			//     { id: '20', code: 'LUD', name: 'Ludhiana', state: 'Punjab', country: 'India', pincode: '141001', isActive: true },
			//     { id: '21', code: 'AGR', name: 'Agra', state: 'Uttar Pradesh', country: 'India', pincode: '282001', isActive: true },
			//     { id: '22', code: 'NAS', name: 'Nashik', state: 'Maharashtra', country: 'India', pincode: '422001', isActive: true },
			//     { id: '23', code: 'RAJ', name: 'Rajkot', state: 'Gujarat', country: 'India', pincode: '360001', isActive: true },
			//     { id: '24', code: 'KOC', name: 'Kochi', state: 'Kerala', country: 'India', pincode: '682001', isActive: true },
			//     { id: '25', code: 'COI', name: 'Coimbatore', state: 'Tamil Nadu', country: 'India', pincode: '641001', isActive: true },
			//     { id: '26', code: 'VIJ', name: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', pincode: '520001', isActive: true },
			//     { id: '27', code: 'MAD', name: 'Madurai', state: 'Tamil Nadu', country: 'India', pincode: '625001', isActive: true },
			//     { id: '28', code: 'GUW', name: 'Guwahati', state: 'Assam', country: 'India', pincode: '781001', isActive: true },
			//     { id: '29', code: 'CHA', name: 'Chandigarh', state: 'Chandigarh', country: 'India', pincode: '160001', isActive: true },
			//     { id: '30', code: 'NOI', name: 'Noida', state: 'Uttar Pradesh', country: 'India', pincode: '201301', isActive: true },
			//   ];
			//   const city = cities.find(c => c.id === id);
			//   if (!city) {
			//     return { error: { status: 404, data: 'City not found' } };
			//   }
			//   return { data: city };
			// },

			query: (id) => `/cities/${id}`,
			transformResponse: transformItemResponse,
			providesTags: (result, error, id) => [{ type: "City", id }],
		}),

		createCity: builder.mutation<City, CityFormData>({
			// queryFn: async (cityData) => {
			// 	const newCity: City = {
			// 		id: Date.now().toString(),
			// 		...cityData,
			// 		createdAt: new Date().toISOString(),
			// 		updatedAt: new Date().toISOString(),
			// 	};
			// 	return { data: newCity };
			// },
      query: (cityData) => ({
        url: '/cities',
        method: 'POST',
        body: cityData,
      }),
      transformResponse: transformItemResponse,
			invalidatesTags: ["City"],
		}),

		updateCity: builder.mutation<City, { id: string, data: Partial<City> }>({
			// queryFn: async ({ id, ...cityData }) => {
			// 	const updatedCity: City = {
			// 		id,
			// 		code: cityData.code || "",
			// 		name: cityData.name || "",
			// 		state: cityData.state || "",
			// 		country: cityData.country || "India",
			// 		pincode: cityData.pincode,
			// 		isActive: cityData.isActive ?? true,
			// 		updatedAt: new Date().toISOString(),
			// 	};
			// 	return { data: updatedCity };
			// },

      query: ({ id, data }) => ({
        url: `/cities/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: transformItemResponse,
			invalidatesTags: (result, error, { id }) => [
				{ type: "City", id },
				"City",
			],
		}),

		deleteCity: builder.mutation<void, string>({
			// queryFn: async (id) => {
			// 	return { data: undefined };
			// },

      query: (id) => ({
        url: `/cities/${id}`,
        method: 'DELETE',
      }),
			invalidatesTags: ["City"],
		}),
	}),
});

export const {
	useGetCitiesQuery,
	useGetCityByIdQuery,
	useCreateCityMutation,
	useUpdateCityMutation,
	useDeleteCityMutation,
} = citiesApi;
