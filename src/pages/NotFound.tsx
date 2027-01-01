import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page not found | B P Infrastructure";
  }, []);

  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pb-20 pt-32">
      <h1 className="title-page max-w-[14ch]">There is nothing built here</h1>
      <p className="mt-6 text-lg text-muted-foreground">This page has moved or never existed.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant="hero" size="xl">
          <Link to="/projects">See our projects</Link>
        </Button>
        <Button asChild variant="heroOutline" size="xl">
          <Link to="/">Go to the homepage</Link>
        </Button>
      </div>
    </section>
  );
};

export default NotFound;
