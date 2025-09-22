import express from 'express';
import { Allnotes,Createnote,updateNote,deleteNote,getAnote} from '../controllers/notesControllers.js';
const router = express.Router();

router.get("/",Allnotes);
router.get("/:id",getAnote);

router.post("/createnote",Createnote);

router.put("/updatenote/:id",updateNote);
router.delete("/deletenote/:id",deleteNote);

export default router;