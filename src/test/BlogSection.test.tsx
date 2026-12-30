import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BlogSection } from '../components/sections/BlogSection';

describe('BlogSection Modal Portal & Scroll Lock', () => {
  afterEach(() => {
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  it('portals the modal directly to document.body above navbar and locks scrolling', () => {
    render(<BlogSection />);

    const readButtons = screen.getAllByRole('button', { name: /read full post/i });
    fireEvent.click(readButtons[0]);

    const dialog = screen.getByRole('dialog');
    expect(dialog.parentElement).toBe(document.body);
    expect(dialog.className).toContain('z-[100]');
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.documentElement.style.overflow).toBe('hidden');
  });

  it('closes via close button and Escape key, restoring document scrolling', () => {
    render(<BlogSection />);

    const readButtons = screen.getAllByRole('button', { name: /read full post/i });
    fireEvent.click(readButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /close blog post modal/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(document.documentElement.style.overflow).toBe('');

    fireEvent.click(readButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
    expect(document.documentElement.style.overflow).toBe('');
  });
});
