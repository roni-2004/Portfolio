import { skillCategories } from "@/lib/portfolio-data";
import { Icon } from "./Icon";
import { Reveal, Section } from "./Reveal";

type Skill = {
  name: string;
  icon: string;
  logo?: string;
  badge?: string;
  kind: "tool" | "practice";
};

// Edit this list to choose which practices appear alongside the tools.
const KEEP_PRACTICES = new Set([
  "Enterprise Systems",
  "Business Process Learning",
  "Requirement Gathering",
  "Problem Solving",
  "Scrum",
  "Kanban",
  "Prompt Engineering",
  "LLM Workflows",
  "REST APIs",
]);

const allTools: Skill[] = skillCategories
  .flatMap((cat) => cat.tools ?? [])
  .map((t) => ({ ...(t as Omit<Skill, "kind">), kind: "tool" as const }));

const allPractices: Skill[] = skillCategories
  .flatMap((cat) => cat.practices ?? [])
  .filter((p) => KEEP_PRACTICES.has(p.name))
  .map((p) => ({ ...(p as Omit<Skill, "kind">), kind: "practice" as const }));

const allSkills = [...allTools, ...allPractices];

function SkillVisual({ item }: { item: Skill }) {
  return (
    <Icon
      name={item.icon}
      isBrand={item.kind === "tool"}
      className="h-7 w-7 text-primary"
    />
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skillset"
      title="What I bring to a delivery team."
      intro="The technologies, methods, and practices I'm building my career around."
    >
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
        {allSkills.map((item, i) => (
          <Reveal key={item.name} delay={i * 25}>
            <div
              className={`glass flex h-[92px] w-[104px] flex-col items-center justify-center gap-2 rounded-2xl px-2 text-center sm:w-[116px] ${
                item.kind === "practice" ? "text-muted-foreground" : "text-foreground"
              }`}
            >
              <SkillVisual item={item} />
              <span className="line-clamp-2 text-xs font-medium leading-tight">{item.name}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}