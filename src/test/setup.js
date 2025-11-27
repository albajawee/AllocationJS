/**
 * Test setup for Jest and React Testing Library
 */
import '@testing-library/jest-dom';

// Mock GSAP for tests
jest.mock('gsap', () => ({
  registerPlugin: jest.fn(),
  timeline: jest.fn(() => ({
    to: jest.fn().mockReturnThis(),
    fromTo: jest.fn().mockReturnThis(),
    kill: jest.fn(),
  })),
  to: jest.fn(),
}));

jest.mock('gsap/MotionPathPlugin', () => ({
  MotionPathPlugin: {},
}));

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});
