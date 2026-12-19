// Approach 1: Using Promises
const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
            .catch((err) => next(err));
    };
};

export { asyncHandler };


//appraoch 2 using try-catch
// const asynchandler=(fn)=>async(req,res,next)=>{}

// try{
//     await fn(req,res,next)
// }catch(error){
//     res.status(error.code || 500).json({
//         success:false,
//         message: error.message
//     })
// }