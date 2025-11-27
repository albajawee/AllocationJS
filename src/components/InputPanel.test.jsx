/**
 * Integration tests for InputPanel component
 */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import InputPanel from '../components/InputPanel';

describe('InputPanel', () => {
  const mockOnAllocate = jest.fn();
  const mockOnCurrencyChange = jest.fn();
  const mockOnMonthlyOpexChange = jest.fn();

  const defaultProps = {
    onAllocate: mockOnAllocate,
    currency: 'USD',
    onCurrencyChange: mockOnCurrencyChange,
    isLoading: false,
    monthlyOpex: '',
    onMonthlyOpexChange: mockOnMonthlyOpexChange,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render input fields', () => {
    render(<InputPanel {...defaultProps} />);
    
    expect(screen.getByLabelText(/total revenue/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/currency/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/monthly opex/i)).toBeInTheDocument();
  });

  it('should call onAllocate with valid amount', async () => {
    const user = userEvent.setup();
    render(<InputPanel {...defaultProps} />);
    
    const input = screen.getByLabelText(/total revenue/i);
    const button = screen.getByRole('button', { name: /allocate/i });
    
    await user.type(input, '10000');
    await user.click(button);
    
    expect(mockOnAllocate).toHaveBeenCalledWith(10000);
  });

  it('should show error for negative amount', async () => {
    const user = userEvent.setup();
    render(<InputPanel {...defaultProps} />);
    
    const input = screen.getByLabelText(/total revenue/i);
    await user.type(input, '-100');
    
    await waitFor(() => {
      expect(screen.getByText(/cannot be negative/i)).toBeInTheDocument();
    });
  });

  it('should show error for zero amount', async () => {
    const user = userEvent.setup();
    render(<InputPanel {...defaultProps} />);
    
    const input = screen.getByLabelText(/total revenue/i);
    const button = screen.getByRole('button', { name: /allocate/i });
    
    await user.type(input, '0');
    await user.click(button);
    
    await waitFor(() => {
      expect(screen.getByText(/greater than zero/i)).toBeInTheDocument();
    });
  });

  it('should disable button when loading', () => {
    render(<InputPanel {...defaultProps} isLoading={true} />);
    
    const button = screen.getByRole('button', { name: /allocating/i });
    expect(button).toBeDisabled();
  });

  it('should reset form on reset button click', async () => {
    const user = userEvent.setup();
    render(<InputPanel {...defaultProps} />);
    
    const input = screen.getByLabelText(/total revenue/i);
    await user.type(input, '5000');
    
    const resetButton = screen.getByRole('button', { name: /reset/i });
    await user.click(resetButton);
    
    expect(input).toHaveValue(null);
  });

  it('should render quick amount buttons', () => {
    render(<InputPanel {...defaultProps} />);
    
    expect(screen.getByText(/\$1,000/)).toBeInTheDocument();
    expect(screen.getByText(/\$5,000/)).toBeInTheDocument();
    expect(screen.getByText(/\$10,000/)).toBeInTheDocument();
  });

  it('should set amount when quick button clicked', async () => {
    const user = userEvent.setup();
    render(<InputPanel {...defaultProps} />);
    
    const quickButton = screen.getByText(/\$10,000/);
    await user.click(quickButton);
    
    const input = screen.getByLabelText(/total revenue/i);
    expect(input).toHaveValue(10000);
  });

  it('should call onCurrencyChange when currency selected', async () => {
    const user = userEvent.setup();
    render(<InputPanel {...defaultProps} />);
    
    const select = screen.getByLabelText(/currency/i);
    await user.selectOptions(select, 'EUR');
    
    expect(mockOnCurrencyChange).toHaveBeenCalledWith('EUR');
  });
});
