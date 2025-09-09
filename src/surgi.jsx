const Style = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  body {
    font-family: 'Inter', sans-serif;
    background-color: #f3f4f6;
    margin: 0;
    padding: 0;
  }
  
  .app-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-height: 100vh;
    padding: 2rem;
    box-sizing: border-box;
  }
  
  .page-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
    padding: 2rem;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    min-height: 80vh;
  }
  
  .page-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 2rem;
  }
  
  .header-content {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    margin-bottom: 1rem;
  }
  
  .header-info {
    text-align: left;
    flex-grow: 1;
  }
  
  .page-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
  }
  
  .page-subtitle {
    font-size: 1rem;
    color: #4b5563;
    margin: 0.25rem 0 0;
  }
  
  .header-nav {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .header-actions {
    display: flex;
    gap: 0.75rem;
    align-items: center;
    flex-wrap: wrap;
  }
  
  .btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 9999px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    text-align: center;
  }
  
  .btn-primary {
    background-color: #4f46e5;
    color: #ffffff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
  
  .btn-primary:hover {
    background-color: #4338ca;
    transform: translateY(-2px);
  }
  
  .btn-outline {
    background-color: transparent;
    border: 2px solid #e5e7eb;
    color: #4b5563;
  }
  
  .btn-outline:hover {
    border-color: #d1d5db;
    background-color: #f9fafb;
  }
  
  .btn-success {
    background-color: #10b981;
    color: #ffffff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }
  
  .btn-success:hover {
    background-color: #059669;
    transform: translateY(-2px);
  }
  
  .btn-accent-purple {
    background-color: #8b5cf6;
    color: #ffffff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .btn-accent-purple:hover {
    background-color: #7c3aed;
    transform: translateY(-2px);
  }

  .btn-accent-orange {
    background-color: #f97316;
    color: #ffffff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .btn-accent-orange:hover {
    background-color: #ea580c;
    transform: translateY(-2px);
  }
  
  .back-btn {
    background-color: transparent;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    transition: transform 0.2s;
  }
  
  .back-btn:hover {
    transform: translateX(-5px);
  }
  
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.5rem;
    width: 100%;
  }
  
  .card {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 1.5rem;
    transition: transform 0.2s, box-shadow 0.2s;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-decoration: none;
    color: inherit;
    position: relative;
  }
  
  .card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
  }
  
  .card-icon {
    font-size: 2rem;
    padding: 0.5rem;
    border-radius: 8px;
  }
  
  .department-icon {
    background-color: #eff6ff;
  }
  
  .doctor-icon {
    background-color: #ecfdf5;
  }
  
  .patient-icon {
    background-color: #fef2f2;
  }
  
  .card-actions {
    display: flex;
    gap: 0.5rem;
    z-index: 10;
  }
  
  .icon-btn {
    background-color: transparent;
    border: none;
    font-size: 1.25rem;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 50%;
    transition: background-color 0.2s;
  }
  
  .edit-btn:hover { background-color: #e5e7eb; }
  .delete-btn:hover { background-color: #fecaca; }
  .view-btn:hover { background-color: #d1d5db; }
  
  .card-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
  }
  
  .card-subtitle {
    font-size: 1rem;
    color: #4b5563;
    margin: 0.25rem 0 0;
  }
  
  .card-action {
    background-color: #e5e7eb;
    color: #374151;
    text-decoration: none;
    font-weight: 600;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    transition: background-color 0.2s;
    align-self: flex-end;
    margin-top: 1rem;
  }
  
  .card-action:hover {
    background-color: #d1d5db;
  }
  
  .empty-state {
    text-align: center;
    padding: 4rem 2rem;
    color: #4b5563;
  }
  
  .empty-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .empty-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin: 0;
  }
  
  .empty-description {
    font-size: 1rem;
    margin-top: 0.5rem;
  }
  
  /* Login View */
  .login-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    width: 100%;
    padding: 2rem;
    box-sizing: border-box;
    background-color: #f3f4f6;
  }
  
  .login-card {
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
    padding: 3rem;
    width: 100%;
    max-width: 450px;
    text-align: center;
  }
  
  .login-header {
    margin-bottom: 2rem;
  }
  
  .login-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    animation: bounce 1.5s infinite;
  }
  
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-10px);
    }
    60% {
      transform: translateY(-5px);
    }
  }
  
  .login-title {
    font-size: 2rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
  }
  
  .login-subtitle {
    color: #6b7280;
    margin-top: 0.5rem;
  }
  
  .login-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .form-group {
    text-align: left;
  }
  
  .form-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #4b5563;
    display: block;
    margin-bottom: 0.5rem;
  }
  
  .form-input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    font-size: 1rem;
    color: #1f2937;
    transition: all 0.2s;
    box-sizing: border-box;
  }

  .form-textarea {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    font-size: 1rem;
    color: #1f2937;
    transition: all 0.2s;
    box-sizing: border-box;
    resize: vertical;
  }
  
  .form-input:focus, .form-textarea:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2);
  }
  
  .password-input {
    position: relative;
  }
  
  .password-toggle {
    position: absolute;
    right: 0.75rem;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.25rem;
  }
  
  .login-button {
    width: 100%;
    background-color: #4f46e5;
    color: #ffffff;
    font-size: 1.125rem;
    font-weight: 700;
    padding: 1rem;
    border: none;
    border-radius: 9999px;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.75rem;
  }
  
  .login-button:hover:not(:disabled) {
    background-color: #4338ca;
    transform: translateY(-2px);
  }
  
  .login-button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .loading-spinner {
    width: 24px;
    height: 24px;
    border: 3px solid #f3f4f6;
    border-top-color: #e5e7eb;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 2rem;
  }
  
  /* Modal */
  .modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
  
  .modal-container {
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    width: 90%;
    max-width: 500px;
    animation: fadeIn 0.3s ease-out;
  }
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid #e5e7eb;
  }
  
  .modal-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
  }
  
  .modal-close {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #4b5563;
  }
  
  .modal-content-wrapper {
    padding: 1.5rem;
  }
  
  .modal-content {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 0.75rem;
  }

  .btn-danger {
    background-color: #ef4444;
    color: #ffffff;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  }

  .btn-danger:hover {
    background-color: #dc2626;
    transform: translateY(-2px);
  }
  
  /* Other styles */
  .error-alert {
    background-color: #fee2e2;
    color: #ef4444;
    padding: 0.75rem 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
  }

  .form-row {
    display: flex;
    gap: 1rem;
    width: 100%;
  }

  .form-row .form-group {
    flex: 1;
  }
  
  .flex-1 {
    flex: 1;
  }

  .search-bar {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 2rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .search-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1f2937;
    margin-bottom: 1rem;
  }
  
  .search-group {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    width: 100%;
    justify-content: center;
  }
  
  .search-label {
    font-size: 0.875rem;
    font-weight: 600;
    color: #4b5563;
    display: block;
    margin-bottom: 0.5rem;
  }
  
  .search-or {
    color: #4b5563;
    font-weight: 500;
  }

  .patient-details {
    margin-top: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    color: #4b5563;
  }

  .patient-details p {
    color: #4b5563;
  }
  
  .patient-dashboard .card-title {
    margin-bottom: 0.5rem;
  }

  .management-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .management-item {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    padding: 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: box-shadow 0.2s;
  }

  .management-item:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .treatment-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .treatment-item {
    background-color: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .treatment-header {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .treatment-icon {
    font-size: 2rem;
    padding: 0.5rem;
    background-color: #e0f2fe;
    border-radius: 8px;
  }
  
  .treatment-details {
    flex-grow: 1;
  }
  
  .treatment-diagnosis {
    font-size: 1.25rem;
    font-weight: 600;
    color: #1f2937;
    margin: 0;
  }
  
  .treatment-meta {
    font-size: 0.875rem;
    color: #4b5563;
    margin: 0.25rem 0 0;
  }
  
  .treatment-summary {
    font-size: 1rem;
    color: #4b5563;
  }
  
  .treatment-summary p {
    margin: 0;
  }

  .treatment-summary a {
    color: #4f46e5;
    font-weight: 500;
    text-decoration: none;
    transition: color 0.2s;
  }
  
  .treatment-summary a:hover {
    color: #3730a3;
    text-decoration: underline;
  }

  .modal-message {
    font-size: 1rem;
    color: #1f2937;
    line-height: 1.5;
  }
`;

export default  Style