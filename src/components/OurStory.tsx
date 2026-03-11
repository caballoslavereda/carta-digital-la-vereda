import familiaImage from '@/assets/familia.jpg';

interface OurStoryProps {
  title: string;
  content: string;
}

export const OurStory = ({ title, content }: OurStoryProps) => {
  return (
    <section className="px-4 py-8">
      <h2 className="text-menu-green text-xl font-semibold tracking-widest uppercase text-center mb-6">
        {title}
      </h2>
      <div className="flex flex-col items-center gap-6">
        <img
          src={familiaImage}
          alt="Nuestra familia"
          className="w-full max-w-md h-auto rounded-lg shadow-md"
        />
        <p className="text-menu-green-muted text-base leading-relaxed text-justify max-w-md whitespace-pre-line">
          {content}
        </p>
      </div>
    </section>
  );
};
