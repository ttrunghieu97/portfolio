import css from '../app/assets/svg/skills/css.svg';
import directus from '../app/assets/svg/skills/directus.svg';
import docker from '../app/assets/svg/skills/docker.svg';
import git from '../app/assets/svg/skills/git.svg';
import html from '../app/assets/svg/skills/html.svg';
import microsoftoffice from '../app/assets/svg/skills/microsoftoffice.svg';
import mongoDB from '../app/assets/svg/skills/mongoDB.svg';
import mysql from '../app/assets/svg/skills/mysql.svg';
import nextJS from '../app/assets/svg/skills/nextJS.svg';
import nginx from '../app/assets/svg/skills/nginx.svg';
import opencv from '../app/assets/svg/skills/opencv.svg';
import python from '../app/assets/svg/skills/python.svg';
import tailwind from '../app/assets/svg/skills/tailwind.svg';
import tensorflow from '../app/assets/svg/skills/tensorflow.svg';
import typescript from '../app/assets/svg/skills/typescript.svg';

const SKILL_MAP: Record<string, string> = {
  'css': css,
  'directus': directus,
  'docker': docker,
  'git': git,
  'html': html,
  'microsoft office': microsoftoffice,
  'mongodb': mongoDB,
  'mysql': mysql,
  'next js': nextJS,
  'nginx': nginx,
  'opencv': opencv,
  'python': python,
  'tailwind': tailwind,
  'tensorflow': tensorflow,
  'typescript': typescript,
};

export const skillsImage = (skill: string) => SKILL_MAP[skill.toLowerCase()];
