// Loads the hand-edited YAML files in /_data.
import { parse } from 'yaml';
import siteRaw from '../../_data/site.yml?raw';
import navigationRaw from '../../_data/navigation.yml?raw';
import partnersRaw from '../../_data/partners.yml?raw';
import membersRaw from '../../_data/members.yml?raw';
import publicationsRaw from '../../_data/publications.yml?raw';
import professorRaw from '../../_data/professor.yml?raw';
import researchRaw from '../../_data/research.yml?raw';

/** Parse a data file, naming the file when there is a mistake in it. */
function load(file: string, raw: string) {
  try {
    return parse(raw);
  } catch (e) {
    throw new Error(`Mistake in _data/${file}: ${(e as Error).message}`);
  }
}

export interface Link { label: string; url: string }
export interface Site {
  title: string; short_name: string; subtitle: string; description: string;
  logo: string; academic_cv_url: string;
}
export interface NavItem { title: string; url: string; highlight?: boolean }
export interface Partner { name: string; name_zh?: string; logo: string; url?: string; description?: string; active?: boolean }
export interface Student {
  name: string; program?: string; other?: string; email?: string; coffee_chat?: string;
  github?: string; linkedin?: string; research_areas?: string[]; duration?: string; home_university?: string;
}
export interface GraduateYear {
  year: number;
  students: { name: string; name_en?: string; thesis_cn?: string; thesis_en?: string }[];
}
export interface Members {
  current_students: Partial<Record<'masters' | 'undergraduates' | 'interns' | 'exchange', Student[] | null>>;
  graduated_students: GraduateYear[];
}
export interface Paper { title: string; authors: string; venue: string; citations?: number; award?: string; url?: string }
export interface PaperGroup { id: string; title: string; papers: Paper[] }
export interface Professor {
  name: string; affiliation: string; name_zh: string; degree: string; role: string; role_sub: string; photo: string;
  links: Link[]; bio: string[]; interests: string[];
  education: { year: number; degree: string; school: string }[];
  awards: { year: string; title: string; org: string }[];
  service: { category: string; items: string[] }[];
  teaching: string[];
}
export interface Research {
  intro: string; directions_intro: string;
  directions: { title: string; text: string }[];
  focus: { title: string; text: string; url: string }[];
}

export const site: Site = load('site.yml', siteRaw);
export const navigation: NavItem[] = load('navigation.yml', navigationRaw).main;
export const partners: Partner[] = (load('partners.yml', partnersRaw).partners as Partner[]).filter((p) => p.active !== false);
export const members: Members = load('members.yml', membersRaw);
export const publications: PaperGroup[] = load('publications.yml', publicationsRaw);
export const professor: Professor = load('professor.yml', professorRaw);
export const research: Research = load('research.yml', researchRaw);
