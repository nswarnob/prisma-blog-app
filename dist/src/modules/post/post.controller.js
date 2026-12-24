import { postService } from "./post.service";
const createPost = async (req, res) => {
    try {
        const result = await postService.createPost(req.body);
        res.status(201).json(result);
    }
    catch (error) {
        console.error("Failed to create post:", error);
        res.status(500).json({ error: "Failed to create post" });
    }
};
export const postController = {
    createPost,
};
//# sourceMappingURL=post.controller.js.map