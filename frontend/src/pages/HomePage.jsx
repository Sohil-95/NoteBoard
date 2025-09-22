import Navbar from "../components/Navbar"
import { useEffect, useState } from "react"
import RateLimitedUI from "../components/RateLimitedUI";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import Loading from "../components/Loading";
import { axiosInstance } from "../lib/axios";
import NotesNotFound from "../components/NoteNotFound";

const HomePage = () => {
  const [israteLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [isloading,setIsLoading]=useState(true);

  useEffect(() => {
  const fetchNotes = async () => {
    try {
      const res = await axiosInstance.get('/notes');
      console.log('✅ API call successful');
      console.log('✅ Response data:', res.data);
      console.log('✅ Data length:', res.data.length);
      
      setNotes(res.data);
      console.log('✅ setNotes called');
      
    } catch (error) {
      console.log('❌ API call failed:', error);
      if (error.response && error.response.status === 429) {
        setIsRateLimited(true);
        toast.error("You are being rate limited. Please try again later.",) 
      }
      toast.error("Failed to fetch notes");
    } finally {
      setIsLoading(false);
    }
  };
  fetchNotes();
}, []);

// Monitor state changes
useEffect(() => {
  console.log('📝 Notes state is now:', notes);
  console.log('📝 Notes length:', notes.length);
}, [notes]);

  return (
    <div className="min-h-screen">
        <Navbar/>
        {israteLimited && <RateLimitedUI/>}

        <div className="max-w-7xl mx-auto p-4 mt-6">
          {isloading && <Loading/>}

          {notes.length===0 && !israteLimited && (<NotesNotFound/>)}

          {notes.length>0 && !israteLimited &&(
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {notes.map((note)=>(
                  <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                ))}
              </div>
          )}
        </div>
    </div>
  )
}

export default HomePage