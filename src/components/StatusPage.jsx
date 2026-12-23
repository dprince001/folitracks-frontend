import { Link } from "react-router-dom";
import imageUrls from "../config/imageUrls";

function StatusIllustration({ type }) {
  const isError = type === "error";

  return (
    <div className="relative mx-auto h-52 w-52 sm:h-60 sm:w-60" aria-hidden="true">
      <div className="absolute inset-0 rounded-full bg-[#F3F4F8]" />
      <div className="absolute inset-5 rounded-full border border-[#E5E7EB] bg-white" />
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-(--blue) text-white sm:h-28 sm:w-28">
        {isError ? (
          <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v4m0 4h.01M10.3 3.9 2.5 17.4A2 2 0 0 0 4.2 20h15.6a2 2 0 0 0 1.7-2.6L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-12 w-12 sm:h-14 sm:w-14" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 9.5a3.5 3.5 0 1 1 5.2 3.06c-1.7.9-2.2 1.7-2.2 3.44M12.5 20h.01" />
            <circle cx="12" cy="12" r="9" />
          </svg>
        )}
      </div>
      <div className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-(--red) text-sm font-bold text-white">
        {isError ? "!" : "404"}
      </div>
    </div>
  );
}

function StatusPage({ type = "not-found" }) {
  const isError = type === "error";

  const retry = () => window.location.reload();

  return (
    <main className="flex min-h-screen flex-col bg-[#FFFCFC] text-(--black)">
      <section className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-5 py-12 text-center sm:px-8">
        <div className="flex w-full flex-col items-center">
          <StatusIllustration type={type} />
          <p className="mt-5 text-sm font-bold uppercase tracking-[0.24em] text-(--red)">
            {isError ? "Something went wrong" : "404 - Page not found"}
          </p>
          <h1 className="mt-3 font-title text-3xl font-bold leading-tight sm:text-5xl">
            {isError ? "We hit a bump in the road." : "This route took a wrong turn."}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-(--grey) sm:text-lg">
            {isError
              ? "The app could not complete your request. Refresh the page and try again."
              : "The page you are looking for does not exist or may have moved."}
          </p>

          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            {isError ? (
              <button
                type="button"
                onClick={retry}
                className="cursor-pointer rounded-md bg-(--blue) px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Try again
              </button>
            ) : (
              <Link
                to="/"
                className="rounded-md bg-(--blue) px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
              >
                Go to homepage
              </Link>
            )}
            <button
              type="button"
              onClick={() => window.history.back()}
              className="cursor-pointer rounded-md border border-[#D8D8E2] bg-white px-7 py-3 text-sm font-bold text-(--blue) transition-colors hover:bg-[#F7F7FA]"
            >
              Go back
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default StatusPage;
