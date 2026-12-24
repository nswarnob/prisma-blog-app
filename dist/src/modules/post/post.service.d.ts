import { Post } from "../../../generated/prisma/client";
declare const createPost: (data: Omit<Post, "id" | "createdAt" | "updatedAt">) => Promise<{
    id: string;
    title: string;
    content: string | null;
    thumbnail: string | null;
    isFeatured: boolean;
    status: import("../../../generated/prisma/enums").PostStatus;
    tags: string[];
    views: number;
    authorId: string;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare const postService: {
    createPost: typeof createPost;
};
export {};
//# sourceMappingURL=post.service.d.ts.map