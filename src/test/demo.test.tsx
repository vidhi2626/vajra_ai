import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { SmartphonePlayer } from '../components/demo/SmartphonePlayer';

describe('Phase 4: Smartphone Demonstration Player Verification', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders realistic smartphone mockup frame and initial QR scan step', () => {
    render(<SmartphonePlayer autoplay={false} />);

    // Renders the mode toggle buttons
    expect(screen.getByRole('button', { name: /Interactive Simulation/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /MP4 Video Player/i })).toBeInTheDocument();

    // Initial stage: Table Standee #08 & QR Detected
    expect(screen.getByText(/Table Standee #08/i)).toBeInTheDocument();
    expect(screen.getByText(/QR Code Detected/i)).toBeInTheDocument();
    expect(screen.getByText(/review\.vajra\.ai\/artisan-roast/i)).toBeInTheDocument();

    // Renders synchronized caption for Step 1
    expect(screen.getByText(/Customer scans branded tabletop QR stand/i)).toBeInTheDocument();
  });

  it('toggles playback with play and pause buttons', () => {
    render(<SmartphonePlayer autoplay={false} />);

    const playBtn = screen.getByRole('button', { name: /Play demonstration/i });
    expect(playBtn).toBeInTheDocument();

    // Start playback
    fireEvent.click(playBtn);
    expect(screen.getByRole('button', { name: /Pause demonstration/i })).toBeInTheDocument();

    // Advance timer by 4 seconds (moves to Stage 2: rating & venue)
    act(() => {
      vi.advanceTimersByTime(4000);
    });

    expect(screen.getByText(/Artisan Roast Café/i)).toBeInTheDocument();
    expect(screen.getByText(/5 Stars — Exceptional!/i)).toBeInTheDocument();

    // Pause playback
    const pauseBtn = screen.getByRole('button', { name: /Pause demonstration/i });
    fireEvent.click(pauseBtn);
    expect(screen.getByRole('button', { name: /Play demonstration/i })).toBeInTheDocument();
  });

  it('jumps directly to step via quick-jump pills', () => {
    const onStepChange = vi.fn();
    render(<SmartphonePlayer autoplay={false} onStepChange={onStepChange} />);

    // Click "4. AI" pill
    const aiPill = screen.getByRole('button', { name: /4\. AI/i });
    fireEvent.click(aiPill);

    // Should display AI suggested review
    expect(screen.getByText(/AI Review Suggested/i)).toBeInTheDocument();
    expect(screen.getByText(/Had an incredible dinner at Artisan Roast!/i)).toBeInTheDocument();
    expect(screen.getByText(/VAJRA AI synthesizes an authentic, articulate draft/i)).toBeInTheDocument();

    // Click "6. Post" pill
    const postPill = screen.getByRole('button', { name: /6\. Post/i });
    fireEvent.click(postPill);

    // Should display Google review sheet simulation
    expect(screen.getByText(/Review successfully published to Google!/i)).toBeInTheDocument();
  });

  it('handles mute and unmute toggling', () => {
    render(<SmartphonePlayer autoplay={false} />);

    const muteBtn = screen.getByRole('button', { name: /Unmute video audio/i });
    expect(muteBtn).toBeInTheDocument();

    fireEvent.click(muteBtn);
    expect(screen.getByRole('button', { name: /Mute video audio/i })).toBeInTheDocument();
  });

  it('restarts demo using replay button', () => {
    render(<SmartphonePlayer autoplay={false} />);

    // Jump to Post stage
    fireEvent.click(screen.getByRole('button', { name: /6\. Post/i }));
    expect(screen.getByText(/Review successfully published to Google!/i)).toBeInTheDocument();

    // Click Replay from Step 1
    const replayBtn = screen.getByRole('button', { name: /Replay From Step 1/i });
    fireEvent.click(replayBtn);

    // Should be back to Table Standee #08
    expect(screen.getByText(/Table Standee #08/i)).toBeInTheDocument();
  });
});
