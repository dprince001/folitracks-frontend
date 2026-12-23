import { generalApiSlice } from "./apiSlice";

const vehicleRegistrationApiSlice = generalApiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createVehicleRegistration: builder.mutation({
      query: (body) => ({
        url: "/vehicle-registration",
        method: "POST",
        body,
      }),
      invalidatesTags: ["VehicleRegistration"],
    }),

    getVehicleRegistrations: builder.query({
      query: (params) => ({
        url: "/vehicle-registration",
        method: "GET",
        params,
      }),
      providesTags: ["VehicleRegistration"],
    }),

    adminGetVehicleRegistrations: builder.query({
      query: (params) => ({
        url: "/admin/registrations",
        method: "GET",
        params,
      }),
      providesTags: ["VehicleRegistration"],
    }),

    getVehicleRegistrationById: builder.query({
      query: (id) => ({
        url: `/vehicle-registration/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "VehicleRegistration", id }],
    }),

    generateRegistrationPaymentLink: builder.mutation({
      query: ({ id, body }) => ({
        url: `/vehicle-registration/${id}/payment-link`,
        method: "POST",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "VehicleRegistration", id },
        "VehicleRegistration",
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateVehicleRegistrationMutation,
  useGetVehicleRegistrationsQuery,
  useAdminGetVehicleRegistrationsQuery,
  useGetVehicleRegistrationByIdQuery,
  useLazyGetVehicleRegistrationByIdQuery,
  useGenerateRegistrationPaymentLinkMutation,
} = vehicleRegistrationApiSlice;
