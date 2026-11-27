import "./globals.css";
import type {Metadata} from "next";
export const metadata:Metadata={title:"AttendWise LPU",description:"Attendance and exam eligibility planner"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}