const asyncHandler =
    require("../utils/asyncHandler");

const {
    executeCode,
} = require(
    "../services/codeExecutionService"
);

const runCode =
    asyncHandler(async (req, res) => {

        const {
            source_code,
            language_id,
            stdin,
        } = req.body;

        if (!source_code || !language_id) {

            res.status(400);

            throw new Error(
                "Missing required fields"
            );
        }

        const result =
            await executeCode({
                source_code,
                language_id,
                stdin,
            });

        res.json(result);
    });

module.exports = {
    runCode,
};