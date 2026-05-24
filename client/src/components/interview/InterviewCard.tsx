import { useNavigate } from "react-router-dom";

interface InterviewCardProps {
  role: string;

  difficulty: string;

  experience: number;

  technologies: string[];

  createdAt: string;

  id: string;

  
}

const InterviewCard = ({
  id,
  role,
  difficulty,
  experience,
  technologies,
  createdAt,
}: InterviewCardProps) => {
  const navigate = useNavigate();

  const difficultyStyles = {
    Easy: `
      bg-emerald-500/15
      text-emerald-400
      border border-emerald-500/20
    `,

    Medium: `
      bg-amber-500/15
      text-amber-400
      border border-amber-500/20
    `,

    Hard: `
      bg-rose-500/15
      text-rose-400
      border border-rose-500/20
    `,
  };

  return (
    <div
      onClick={() =>
        navigate(`/interviews/${id}`)
      }
      className="
        group
        relative

        h-full
        flex flex-col

        overflow-hidden

        rounded-3xl

        border border-white/10

        bg-gradient-to-br
        from-slate-900/95
        via-slate-900/90
        to-slate-950

        backdrop-blur-xl

        p-6

        cursor-pointer

        transition-all duration-500

        hover:-translate-y-2
        hover:border-violet-500/40
        hover:shadow-[0_20px_60px_rgba(139,92,246,0.18)]

        active:scale-[0.98]
      "
    >
      {/* GLOW */}

      <div
        className="
          absolute
          top-0 right-0

          w-40 h-40

          bg-violet-500/10

          blur-3xl

          rounded-full

          opacity-0
          group-hover:opacity-100

          transition-all duration-700
        "
      />

      {/* TOP */}

      <div className="relative z-10 flex items-start justify-between gap-4">

        <div className="flex items-center gap-4 min-w-0">

          {/* ICON */}

          <div
            className="
              w-12 h-12
              shrink-0
              aspect-square

              rounded-2xl

              bg-gradient-to-br
              from-violet-500
              to-fuchsia-500

              flex items-center justify-center

              text-lg

              shadow-lg
              shadow-violet-500/20

              group-hover:scale-110

              transition-transform duration-300
            "
          >
            💼
          </div>

          {/* TITLE */}

          <div className="min-w-0">

            <h2
              className="
                text-xl
                font-bold

                text-white

                truncate
              "
            >
              {role}
            </h2>

            <p className="text-slate-400 text-sm mt-1">
              {experience} Years Experience
            </p>
          </div>
        </div>

        {/* DIFFICULTY */}

        <span
          className={`
            px-4 py-2

            rounded-full

            text-xs
            font-semibold

            whitespace-nowrap

            backdrop-blur-md

            ${difficultyStyles[
            difficulty as keyof typeof difficultyStyles
            ]
            }
          `}
        >
          {difficulty}
        </span>
      </div>

      {/* TECH STACK */}

      <div className="relative z-10 flex flex-wrap gap-2 mt-7 min-h-[44px]">

        {technologies
          .slice(0, 3)
          .map((tech) => (
            <span
              key={tech}
              className="
                px-3 py-2

                rounded-xl

                bg-white/5
                border border-white/10

                text-sm
                text-slate-300

                backdrop-blur-md

                transition-all duration-300

                hover:bg-violet-500/10
                hover:border-violet-500/30
                hover:text-white
              "
            >
              {tech}
            </span>
          ))}

        {technologies.length > 3 && (
          <span
            className="
              px-3 py-2

              rounded-xl

              bg-violet-500/10
              border border-violet-500/20

              text-sm
              text-violet-300
            "
          >
            +{technologies.length - 3}
          </span>
        )}
      </div>

      {/* FOOTER */}

      <div
        className="
          relative z-10

          mt-auto
          pt-8

          flex items-center justify-between
        "
      >
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-500">
            Created
          </p>

          <p className="text-sm text-slate-300 mt-1">
            {new Date(
              createdAt
            ).toLocaleDateString()}
          </p>
        </div>

        <div
          className="
            flex items-center gap-2

            text-violet-400

            text-sm
            font-medium

            group-hover:translate-x-1

            transition-transform duration-300
          "
        >
          Open

          <span className="text-lg">
            →
          </span>
        </div>
      </div>
    </div>
  );
};

export default InterviewCard;