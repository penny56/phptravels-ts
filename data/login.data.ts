export const frontendValidationCases = [
    {
        desc: "没有@符号",
        email: "abcdef",
        expectedValidity: "typeMismatch"
    },
    {
        desc: "@在开头",
        email: "@example.com",
        expectedValidity: "typeMismatch"
    },
    {
        desc: "@在结尾",
        email: "abc@",
        expectedValidity: "typeMismatch"
    },
    {
        desc: "以.结尾",
        email: "abc@abc.",
        expectedValidity: "typeMismatch"
    },
    {
        desc: ".在域之前",
        email: "abc@.com",
        expectedValidity: "typeMismatch"
    },
    {
        desc: "双@符号",
        email: "abc@@example.com",
        expectedValidity: "typeMismatch"
    }
];