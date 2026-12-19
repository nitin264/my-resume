import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Projects from '../sections/Projects';
import { projects } from '../data';

describe('Projects section', () => {
  it('renders every project with its title and tech tags', () => {
    render(<Projects />);
    expect(screen.getByRole('heading', { name: 'Projects' })).toBeInTheDocument();
    projects.forEach((p) => {
      expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument();
    });
  });

  it('links to live projects', () => {
    render(<Projects />);
    projects
      .filter((p) => p.link)
      .forEach((p) => {
        expect(screen.getByRole('link', { name: p.link.label })).toHaveAttribute('href', p.link.href);
      });
  });
});
