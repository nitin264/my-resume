import { hero } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>© {new Date().getFullYear()} {hero.name}</p>
        <p>
          Built with React and Vite.{' '}
          <a className="text-link" href="https://github.com/nitin264/my-resume" target="_blank" rel="noopener noreferrer">
            View the source
          </a>
        </p>
      </div>
    </footer>
  );
}
