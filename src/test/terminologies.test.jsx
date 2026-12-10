import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TerminologiesArticle } from '../content/articles/TerminologiesArticle';

describe('TerminologiesArticle notes', () => {
  it('keeps the sticky note hidden until the reader clicks Notes', async () => {
    const user = userEvent.setup();
    render(<TerminologiesArticle />);

    const button = screen.getByRole('button', { name: 'Notes' });
    const note = screen.getByText('So will “The cat” be saved as the state?');

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(note).not.toBeVisible();

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveTextContent('Hide notes');
    expect(note).toBeVisible();

    // The note flips up before it hides.
    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(note).not.toBeVisible());
  });
});
