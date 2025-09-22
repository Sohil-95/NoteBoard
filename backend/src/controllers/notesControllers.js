import Note from "../models/Note.js";

export const Allnotes=async(req, res) => {
  try {
    const notes=await Note.find().sort({createdAt:-1});
    res.status(200).json(notes);
  } catch (error){
    console.error("Error fetching notes",error);
    res.status(500).json({message:"Error fetching notes",error: error.message});
  }
}

export const getAnote=async(req, res) => {
  try {
    const {id}=req.params;
    const note=await Note.findById(id);
    if(!note){
        return res.status(404).json({message:"Note not found"});
    }
    res.status(200).json(note);
  }
  catch (error) {
    console.error("Error fetching note",error);
    res.status(500).json({message:"Error fetching note",error: error.message});
  }
}

export const Createnote=async(req, res) => {
  try {
    const {title,content}=req.body;
    if(!title || !content){
        return res.status(400).json({message:"Title and Content are required"});
    }
    const note=new Note({title,content});
    const savedNote=await note.save(); 

    res.status(201).json(savedNote);  
  } catch (error) {
    console.error("Error creating note",error);
    res.status(500).json({message:"Error creating note",error: error.message});
  }
}

export const updateNote=async(req, res) => {
  try {
    const {id}=req.params;
    const {title,content}=req.body;
    const updatedNote=await Note.findByIdAndUpdate(id,{title,content},{new:true});
    if(!updatedNote){
        return res.status(404).json({message:"Note not found"});
    }
    res.status(200).json(updatedNote);
  } catch (error) {
    console.error("Error updating note",error);
    res.status(500).json({message:"Error updating note",error: error.message});
  }
}

export const deleteNote=async(req, res) => {
  try {
    const {id}=req.params;
    const deletedNote=await Note.findByIdAndDelete(id);
    if(!deletedNote){
        return res.status(404).json({message:"Note not found"});
    }
    res.status(200).json(deletedNote);
  } catch (error) {
    console.error("Error deleting note",error);
    res.status(500).json({message:"Error deleting note",error: error.message});
  }
}