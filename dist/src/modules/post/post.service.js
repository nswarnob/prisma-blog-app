import { prisma } from "../../lib/prisma";
const createPost = async (data) => {
    const result = await prisma.post.create({
        data,
    });
    return result;
};
export const postService = {
    createPost,
};
//# sourceMappingURL=post.service.js.map