import React from 'react';
import { render, screen } from '@testing-library/react';
import Progress from '../../src/components/progress/Progress';
import ProgressWithMessage from '../../src/components/progressWithMessage/ProgressWithMessage';

describe('Progress', () => {
  it('mounts and removes the indicator as visibility changes', () => {
    const { container, rerender } = render(<Progress show={false} />);
    expect(container.firstChild).toBeNull();

    rerender(<Progress show />);
    expect(container.querySelector('.progress.infinite')).not.toBeNull();

    rerender(<Progress show={false} />);
    expect(container.firstChild).toBeNull();
  });
});

describe('ProgressWithMessage', () => {
  it('replaces the previous message when the message changes', () => {
    const { rerender } = render(<ProgressWithMessage message="Preparing report" />);
    expect(screen.getByText('Preparing report')).toBeTruthy();

    rerender(<ProgressWithMessage message="Downloading report" />);
    expect(screen.queryByText('Preparing report')).toBeNull();
    expect(screen.getByText('Downloading report')).toBeTruthy();
  });
});
