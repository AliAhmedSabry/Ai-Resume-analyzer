import type { Route } from "./+types/home";
import Navbar from "~/componets/Navbar";
import {resume} from "~/Constants/Index";
import Resumecard from "~/componets/Resumecard";
import FloatingBackground from "~/componets/FloatingBackground";
import {usePuterStore} from "~/lib/puter";
import {useLocation, useNavigate} from "react-router";
import {useEffect} from "react";



export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  const { auth } = usePuterStore();
  const navigate = useNavigate();

  useEffect(() => {
    if(!auth.isAuthenticated) {
      navigate('/auth?next=/');
    }
  }, [auth.isAuthenticated, navigate])

  return <main>
    <Navbar />
<section className={"main-section"}>
  <div className={"page-heading py-16"}>
    <h1>Track your Applications & Resume Ratings</h1>
    <h2>Review your submissions and check AI-powered feedback.</h2>
  </div>
  {resume.length > 0 && (
      <div className="resumes-section">
        {resume.map((resume) => (
            <Resumecard key={resume.id} resume={resume} />
        ))}
      </div>
  )}
  <div className="floating-background fade-in-bg sm:blur-in-3xl hidden sm:block">
    <FloatingBackground />
  </div>


</section>

  </main>
}
