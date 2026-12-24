export declare const auth: import("better-auth").Auth<{
    database: (options: import("better-auth").BetterAuthOptions) => import("better-auth").DBAdapter<import("better-auth").BetterAuthOptions>;
    trustedOrigins: string[];
    user: {
        additionalFields: {
            firstName: {
                type: "string";
                required: true;
            };
            lastName: {
                type: "string";
                required: true;
            };
            role: {
                type: "string";
                enum: string[];
                default: string;
            };
            phoneNumber: {
                type: "string";
                required: false;
            };
            status: {
                type: "string";
                enum: string[];
                default: string;
            };
        };
    };
    emailAndPassword: {
        enabled: true;
        autoSignIn: false;
        requireEmailVerification: true;
    };
    emailVerification: {
        sendOnSignUp: true;
        sendVerificationEmail: ({ user, url }: {
            user: import("better-auth").User;
            url: string;
            token: string;
        }) => Promise<void>;
    };
}>;
//# sourceMappingURL=auth.d.ts.map