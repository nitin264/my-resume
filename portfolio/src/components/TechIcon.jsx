import {
  SiBamboo, SiBitbucket, SiDocker, SiFastapi, SiFlask, SiGit, SiJavascript, SiJira,
  SiPandas, SiPostgresql, SiPython, SiSqlalchemy,
} from 'react-icons/si';
import { VscAzureDevops } from 'react-icons/vsc';
import { FaCode, FaDatabase, FaServer, FaShieldAlt, FaTools } from 'react-icons/fa';

const ICONS = {
  python: SiPython,
  javascript: SiJavascript,
  fastapi: SiFastapi,
  flask: SiFlask,
  postgresql: SiPostgresql,
  sqlalchemy: SiSqlalchemy,
  pandas: SiPandas,
  docker: SiDocker,
  git: SiGit,
  azure: VscAzureDevops,
  bitbucket: SiBitbucket,
  bamboo: SiBamboo,
  jira: SiJira,
  code: FaCode,
  database: FaDatabase,
  server: FaServer,
  shield: FaShieldAlt,
  tools: FaTools,
};

export default function TechIcon({ name, size = 15 }) {
  const Icon = ICONS[name] ?? FaCode;
  return <Icon size={size} aria-hidden focusable="false" />;
}
