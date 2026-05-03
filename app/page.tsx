export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-950">
      <header className="border-b border-stone-200 bg-white/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-stone-500">
              Video Batch Renamer
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-stone-950 sm:text-2xl">
              视频文件批量重命名
            </h1>
          </div>
          <a
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-stone-300 hover:bg-stone-100 hover:text-stone-950"
            href="https://github.com/user52992/batch-rename-video-files"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub repository"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.28-.01-1.2-.02-2.18-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.3 1.18-3.11-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.19a10.94 10.94 0 0 1 5.78 0c2.2-1.5 3.16-1.19 3.16-1.19.63 1.58.24 2.75.12 3.04.74.81 1.18 1.85 1.18 3.11 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.03.78 2.08 0 1.5-.01 2.72-.01 3.09 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-6 py-16 sm:px-8">
        <section className="w-full max-w-3xl rounded-[2rem] border border-stone-200 bg-white p-10 shadow-[0_20px_80px_rgba(28,25,23,0.08)]">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-stone-500">
            Pure frontend utility
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950">
            Video Batch Renamer is wired into the current homepage shell.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600">
            The project title is shown on the left, with the GitHub repository
            link on the right. The upload, per-file rename, and batch download
            flow can be migrated into this Next.js version next.
          </p>
        </section>
      </main>
    </div>
  );
}
