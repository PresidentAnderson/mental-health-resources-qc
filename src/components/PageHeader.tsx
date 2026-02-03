interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="bg-gradient-to-r from-calm-600 to-calm-500 px-4 py-14 text-white md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-calm-100 md:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
