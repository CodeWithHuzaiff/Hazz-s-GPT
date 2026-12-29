import express from "express";
import Thread from "../models/thread.js";
import getApiResponse from "../utils/openai.js";

const router = express.Router();

//get all threads 
router.get("/thread",async(req,res)=>{
    try{
        const threads = await Thread.find({}).sort({updatedAt:-1});
        res.json(threads);
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Error retriving all Threads"});
    }
});

//get specific thread
router.get("/thread/:threadId",async(req,res)=>{
    const {threadId} = req.params;
    try{
        const thread = await Thread.findOne({threadId});
        if(!thread){
            res.status(404).json({error:"No Thread ID found"});
            return;
        }
        res.json(thread.messages);
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Error retriving Chat"});
    }
});


//Delete thread
router.delete("/thread/:threadId",async(req,res)=>{
    const {threadId} = req.params;
    try{
        const deletedThread = await Thread.findOneAndDelete({threadId});
        if(!deletedThread){
            res.status(404).json({error:"Couldn't delete the chat"});
            return;
        }
        res.status(200).json({success:true,message:"Chat Deleted"});
    }catch(err){
        console.log(err);
        res.status(500).json({error:"Error while deleting Chat"});
    }
});

//new and update thread route....
router.post("/chat",async(req,res)=>{
    
    //retreiving the thread_id and message from frontend
    const {threadId,message} = req.body;

    // validation..
    if(!threadId || !message){
        res.status(400).json({error:"Missing ThreadId or Message"});
        return;
    }
    
    try{
        //finding thread with the help of thread id
        const thread = await Thread.findOne({threadId});

        //if not exits then create one...
        if(!thread){
            thread =new Thread({
                threadId,
                title:message.substring(0,30) + "...",
                message:[{role:"user",content:message}]
            });
        }

        //if exists then just add message to the thread
        else{
            thread.messages.push({role:"user",content:message});
        }

        //get response from AI
        const aiResponse = await getApiResponse(message);
        
        //push response,update date and save thread
        thread.messages.push({role:"assistant",content:aiResponse});
        thread.updatedAt = new Date();
        await thread.save();
        
        //sending response to frontend
        res.json({reply:aiResponse});


    }catch(err){
        console.log(err);
        res.status(500).json({error:"Something went wrong!"})
    }
});





// router.post("/test",async (req,res)=>{
//     try{
//       const thread = new Thread({
//         threadId:"demo2",
//         title:"Testing new second thread"
//       });
//       const responce=await thread.save();
//       res.send(responce);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error:"Failed to save into DB!"});
//     }
// });

export default router;