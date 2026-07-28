export const frontendValidationCases = [
    {
        desc: "没有@符号",
        email: "abcdef",
    },
    {
        desc: "@在开头",
        email: "@example.com",
    },
    {
        desc: "@在结尾",
        email: "abc@",
    },
    {
        desc: "以.结尾",
        email: "abc@abc.",
    },
    {
        desc: ".在域之前",
        email: "abc@.com",
    },
    {
        desc: "双@符号",
        email: "abc@@example.com",
    }
];