const { z } = require("zod");

const sendIdentificationSchema = z.object({
  body: z.object({
    id: z.string().min(1, "id không được để trống"),

    deviceId: z.string().min(1, "deviceId không được để trống"),

    nfcImg: z.string().min(1, "nfcImg không được để trống"),

    policyAgreement: z
      .string()
      .min(1, "policyAgreement không được để trống"),

    extraInfo: z.string().optional(),

    type: z.string().optional(),

    number: z.string().min(1, "number không được để trống"),

    name: z.string().min(1, "name không được để trống"),

    dob: z.string().min(1, "dob không được để trống"),

    sex: z.enum(["M", "F"], {
      message: "sex phải là M hoặc F",
    }),

    nationality: z
      .string()
      .min(1, "nationality không được để trống"),

    doe: z.string().min(1, "doe không được để trống"),

    por: z.string().optional(),

    poo: z.string().min(1, "poo không được để trống"),

    religion: z.string().optional(),

    nation: z.string().optional(),

    registerDate: z.string().optional(),

    symbol: z.string().optional(),

    father: z.string().optional(),

    mother: z.string().optional(),

    couple: z.string().optional(),

    identity: z.string().optional(),
  }),

  params: z.object({}),

  query: z.object({}),
});

module.exports = sendIdentificationSchema;