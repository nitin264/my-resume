import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from '../components/Footer';
import { hero } from '../data';

describe('Footer', () => {
  it('shows the name and links to the source', () => {
    render(<Footer />);
    expect(screen.getByText(new RegExp(hero.name, 'i'))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view the source/i })).toHaveAttribute(
      'href',
      'https://github.com/nitin264/my-resume',
    );
  });
});
