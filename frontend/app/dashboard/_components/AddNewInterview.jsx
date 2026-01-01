"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from 'uuid';
import { useUser } from "@clerk/nextjs";
import moment from "moment";
import { useRouter } from "next/navigation";

function AddNewInterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setJobPosition] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobExperience, setJobExperience] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useUser();

  // UPDATED: This is the new onSubmit function
  const onSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    // Fetch questions from your ML API proxy
    const res = await fetch("/api/ml/get-questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobrole: jobPosition,
        jobdesc: jobDesc,
        years: jobExperience
      }),
    });
    const data = await res.json();
    const questions = data.questions;

    if (questions && questions.length > 0) {
      // Save to DB as before
      const resp = await db.insert(MockInterview)
        .values({
          mockId: uuidv4(),
          jsonMockResp: JSON.stringify(questions),
          jobPosition: jobPosition,
          jobDesc: jobDesc,
          jobExperience: jobExperience,
          createdBy: user?.primaryEmailAddress?.emailAddress,
          createdAt: moment().format('DD-MM-yyyy')
        })
        .returning({ mockId: MockInterview.mockId });

      if (resp) {
        setOpenDialog(false);
        router.push('/dashboard/interview/' + resp[0]?.mockId);
      }
    } else {
      alert("No questions found for this role/experience.");
    }
    setLoading(false);
  };

  return (
    <div>
      <div
        className="min-h-[150px] p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer flex items-center justify-center"
        onClick={() => setOpenDialog(true)}
      >
        <h2 className="font-bold text-lg text-center">+ Add New</h2>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent
          className="max-w-[600px] min-h-[450px] rounded-lg border bg-white shadow-xl p-6 z-50"
          style={{ backgroundColor: "white" }}
        >
          <DialogHeader className="flex flex-col gap-2 text-left sm:text-left">
            <DialogTitle className="text-xl font-semibold" style={{ marginLeft: "20px", marginBottom: "2px", marginTop: "20px" }}>
              Tell us more about your job interviewing
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-700 " style={{ marginLeft: "25px", marginBottom: "40px", marginTop: "3px", fontSize: "14px" }}>
              Add Details about your job position/role, job description and years of experience
            </DialogDescription>
          </DialogHeader>

          {/* Form Inputs */}
          <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ marginLeft: "20px", marginBottom: "5px" }}>Job Role/Job Position</label>
              <Input
                placeholder="Ex. Full Stack Developer"
                className="w-6/7 px-3 text-sm border rounded-md"
                style={{ height: "40px", marginLeft: "25px", marginBottom: "20px" }}
                value={jobPosition || ''}
                onChange={e => setJobPosition(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ marginLeft: "20px", marginBottom: "5px" }}>Job Description/ Tech Stack (in Short)</label>
              <Textarea
                placeholder="Ex. React, Angular, NodeJs, MySql etc"
                className="w-6/7 px-3 text-sm border rounded-md"
                style={{ minHeight: "80px", marginLeft: "25px", marginBottom: "20px" }}
                value={jobDesc || ''}
                onChange={e => setJobDesc(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1" style={{ marginLeft: "20px", marginBottom: "5px" }}>Years of experience</label>
              <Input
                placeholder="Ex. 5"
                type="number"
                className="w-6/7 px-3 text-sm border rounded-md"
                style={{ height: "40px", marginLeft: "25px", marginBottom: "20px" }}
                value={jobExperience || ''}
                onChange={e => setJobExperience(e.target.value)}
                required
              />
            </div>

            <div className="flex justify-end gap-4" style={{ margin: "5px", padding: "5px" }}>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setOpenDialog(false)}
                className="text-sm px-4 py-2"
                style={{ margin: "5px 5px", padding: "8px 20px" }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="text-sm px-4 py-2 bg-[#5c4bff] text-white hover:bg-[#4438cae0]"
                style={{ margin: "5px 5px", padding: "8px 25px" }}
              >
                {loading ?
                  <>
                    <svg
                      className="animate-spin inline-block mr-2"
                      width="20"
                      height="20"
                      viewBox="0 0 50 50"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      stroke="#ffffff"
                    >
                      <circle
                        cx="25"
                        cy="25"
                        r="20"
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity="0.2"
                      />
                      <circle
                        cx="25"
                        cy="25"
                        r="20"
                        strokeWidth="5"
                        strokeLinecap="round"
                        stroke="#ffffff"
                        strokeDasharray="31.4 31.4"
                        strokeDashoffset="31.4"
                      >
                        <animate
                          attributeName="stroke-dashoffset"
                          from="31.4"
                          to="0"
                          dur="1s"
                          repeatCount="indefinite"
                        />
                      </circle>
                    </svg>
                    <span style={{ color: "black", fontWeight: "600" }}>Generating questions</span>
                  </> : 'Start Interview'
                }
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewInterview;






// "use client";

// import React, { useState } from "react";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// // import { chatSession } from "@/utils/GeminiAImodel";
// import { LoaderCircle } from "lucide-react";
// import {db  } from "@/utils/db";
// import { MockInterview } from "@/utils/schema";
// import { v4 as uuidv4 } from 'uuid';
// import { useUser } from "@clerk/nextjs";
// import moment from "moment";
// import { useRouter, userRouter } from "next/navigation";


// function AddNewInterview() {
//   const [openDialog, setOpenDialog] = useState(false);
//   const [jobPosition, setJobPosition] = useState('');
//   const [jobDesc, setJobDesc] = useState('');
//   const [jobExperience, setJobExperience] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [jsonResponse,setJsonRespons]=useState([]);
//   const router=useRouter();
//   const {user}=useUser();

//   const onSubmit = async (e) => {
//     setLoading(true)
//     e.preventDefault();
//     console.log(jobPosition, jobDesc, jobExperience);

//     const InputPrompt="Job Position: "+jobPosition+", Job Description: "+jobDesc+", Year of Experience: "+jobExperience+",Depends on Job Position, Job Description & Years of Experience give us "+process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT+" Interview questions along with Answers in JSON format give questions and answers as field in JSON";

//     const result = await chatSession.sendMessage(InputPrompt);
//     // const MockJsonResp=(result.response.text()).replace('```json','').replace('```','')
//     // console.log(JSON.parse(MockJsonResp));
// let rawText = await result.response.text();

// // Remove leading/trailing code fences and optional "json" label
// let cleanedText = rawText
//   .replace(/^\s*```(?:json)?\s*/i, '') // Removes leading ```
//   .replace(/\s*```\s*$/i, '')          // Removes trailing ```
//   .trim();

// let parsedJson;
// try {
//   parsedJson = JSON.parse(cleanedText);
//   setJsonRespons(parsedJson); // or setJsonResponse if that's your state setter
//   console.log(parsedJson);
// } catch (err) {
//   console.error("Failed to parse JSON. Cleaned string:", cleanedText);
//   // Optionally show a toast or alert here
// }
    
//     // setJsonRespons(MockJsonResp);

//     if(cleanedText) //MockJsonResp
//     {
//     const resp=await db.insert(MockInterview)
//     .values({
//        mockId:uuidv4(),
//        jsonMockResp:cleanedText, //MockJsonResp,
//        jobPosition:jobPosition,
//        jobDesc:jobDesc,
//        jobExperience:jobExperience,
//        createdBy:user?.primaryEmailAddress?.emailAddress,
//        createdAt:moment().format('DD-MM-yyyy')
//     }).returning({mockId:MockInterview.mockId})

//     console.log("Inserted ID:",resp)
//     if(resp){
//       setOpenDialog(false);
//       router.push('/dashboard/interview/'+resp[0]?.mockId)
//     }
//   }
//   else{
//     console.log("ERROR");
    
//   }
//     setLoading(false);
    
//   };

//   return (
//     <div>
//       <div
//         className="min-h-[150px] p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer flex items-center justify-center"
//         onClick={() => setOpenDialog(true)}
//       >
//         <h2 className="font-bold text-lg text-center">+ Add New</h2>
//       </div>

//       <Dialog open={openDialog} onOpenChange={setOpenDialog}>
//         <DialogContent
//           className="max-w-[600px] min-h-[450px] rounded-lg border bg-white shadow-xl p-6 z-50"
//           style={{ backgroundColor: "white"}}
//         >
//           <DialogHeader className="flex flex-col gap-2 text-left sm:text-left">
//             <DialogTitle className="text-xl font-semibold" style={{ marginLeft: "20px", marginBottom: "2px", marginTop: "20px" }}>
//               Tell us more about your job interviewing
//             </DialogTitle>
//             <DialogDescription className="text-sm text-gray-700 " style={{ marginLeft: "25px", marginBottom: "40px", marginTop: "3px", fontSize: "14px" }}>
//               Add Details about your job position/role, job description and years of experience
//             </DialogDescription>
//           </DialogHeader>

//           {/* Form Inputs */}
//           <form onSubmit={onSubmit} className="mt-6 flex flex-col gap-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ marginLeft: "20px", marginBottom: "5px" }}>Job Role/Job Position</label>
//               <Input
//                 placeholder="Ex. Full Stack Developer"
//                 className="w-6/7 px-3 text-sm border rounded-md"
//                 style={{ height: "40px", marginLeft: "25px", marginBottom: "20px" }}
//                 value={jobPosition || ''}
//                 onChange={e => setJobPosition(e.target.value)}
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ marginLeft: "20px", marginBottom: "5px" }}>Job Description/ Tech Stack (in Short)</label>
//               <Textarea
//                 placeholder="Ex. React, Angular, NodeJs, MySql etc"
//                 className="w-6/7 px-3 text-sm border rounded-md"
//                 style={{ minHeight: "80px", marginLeft: "25px", marginBottom: "20px"}}
//                 value={jobDesc || ''}
//                 onChange={e => setJobDesc(e.target.value)}
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1" style={{ marginLeft: "20px", marginBottom: "5px" }}>Years of experience</label>
//               <Input
//                 placeholder="Ex. 5"
//                 type="number"
//                 className="w-6/7 px-3 text-sm border rounded-md"
//                 style={{ height: "40px", marginLeft: "25px", marginBottom: "20px"}}
//                 value={jobExperience || ''}
//                 onChange={e => setJobExperience(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="flex justify-end gap-4" style={{ margin: "5px", padding: "5px" }}>
//               <Button
//                 type="button"
//                 variant="ghost"
//                 onClick={() => setOpenDialog(false)}
//                 className="text-sm px-4 py-2"
//                 style={{ margin: "5px 5px", padding: "8px 20px" }}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 type="submit"
//                 disabled={loading}
//                 className="text-sm px-4 py-2 bg-[#5c4bff] text-white hover:bg-[#4438cae0]"
//                 style={{ margin: "5px 5px", padding: "8px 25px" }}
//               >
//                 {loading?
//                 <>
//                 {/* <LoaderCircle className='animate-spin' /> */}
//                 <svg
//                   className="animate-spin inline-block mr-2"
//                   width="20"
//                   height="20"
//                   viewBox="0 0 50 50"
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   stroke="#ffffff"
//                 >
//                   <circle
//                     cx="25"
//                     cy="25"
//                     r="20"
//                     strokeWidth="5"
//                     strokeLinecap="round"
//                     opacity="0.2"
//                   />
//                   <circle
//                     cx="25"
//                     cy="25"
//                     r="20"
//                     strokeWidth="5"
//                     strokeLinecap="round"
//                     stroke="#ffffff"
//                     strokeDasharray="31.4 31.4"
//                     strokeDashoffset="31.4"
//                   >
//                     <animate
//                       attributeName="stroke-dashoffset"
//                       from="31.4"
//                       to="0"
//                       dur="1s"
//                       repeatCount="indefinite"
//                     />
//                   </circle>
//                 </svg>
//                 <span style={{ color: "black", fontWeight: "600" }}>Generating questions</span>
//                 </>:'Start Interview'
//               }
//               </Button>
//             </div>
//           </form>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// export default AddNewInterview;

