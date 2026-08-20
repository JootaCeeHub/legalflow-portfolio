
import { errorHandler } from '@/utils/errorHandler';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
  component: string;
  timestamp: Date;
}

export interface ComponentTest {
  name: string;
  test: () => Promise<ValidationResult>;
  priority: 'high' | 'medium' | 'low';
}

class FunctionalityValidator {
  private tests: Map<string, ComponentTest> = new Map();
  private lastResults: Map<string, ValidationResult> = new Map();

  constructor() {
    this.registerCoreTests();
  }

  private registerCoreTests() {
    // Navigation tests
    this.registerTest({
      name: 'navbar-functionality',
      priority: 'high',
      test: async () => {
        const errors: string[] = [];
        const warnings: string[] = [];

        try {
          // Check if navbar exists
          const navbar = document.querySelector('nav');
          if (!navbar) {
            errors.push('Navbar element not found');
          }

          // Check navigation links
          const navLinks = document.querySelectorAll('nav a[href]');
          if (navLinks.length === 0) {
            warnings.push('No navigation links found');
          }

          // Check login button
          const loginButton = document.querySelector('[aria-label*="sesión"], [aria-label*="login"]');
          if (!loginButton) {
            warnings.push('Login button not found or missing aria-label');
          }

          // Check dropdowns
          const dropdowns = document.querySelectorAll('[role="menu"], [data-radix-popper-content-wrapper]');
          dropdowns.forEach((dropdown, index) => {
            const hasBackground = window.getComputedStyle(dropdown as Element).backgroundColor !== 'rgba(0, 0, 0, 0)';
            if (!hasBackground) {
              warnings.push(`Dropdown ${index + 1} may be transparent`);
            }
          });

        } catch (error) {
          errors.push(`Navigation test error: ${(error as Error).message}`);
        }

        return {
          isValid: errors.length === 0,
          errors,
          warnings,
          component: 'navbar-functionality',
          timestamp: new Date()
        };
      }
    });

    // Authentication tests
    this.registerTest({
      name: 'auth-functionality',
      priority: 'high',
      test: async () => {
        const errors: string[] = [];
        const warnings: string[] = [];

        try {
          // Check if auth context is available
          const authContextExists = window.localStorage.getItem('supabase.auth.token') !== null;
          if (!authContextExists) {
            warnings.push('No auth token found in localStorage');
          }

          // Check auth modal functionality
          const authModal = document.querySelector('[role="dialog"]');
          if (authModal) {
            const modalBackground = window.getComputedStyle(authModal).backgroundColor;
            if (modalBackground === 'rgba(0, 0, 0, 0)') {
              warnings.push('Auth modal may be transparent');
            }
          }

          // Check form validation
          const emailInputs = document.querySelectorAll('input[type="email"]');
          const passwordInputs = document.querySelectorAll('input[type="password"]');
          
          if (emailInputs.length === 0 && passwordInputs.length === 0) {
            warnings.push('No auth form inputs found');
          }

        } catch (error) {
          errors.push(`Auth test error: ${(error as Error).message}`);
        }

        return {
          isValid: errors.length === 0,
          errors,
          warnings,
          component: 'auth-functionality',
          timestamp: new Date()
        };
      }
    });

    // Form validation tests
    this.registerTest({
      name: 'forms-functionality',
      priority: 'medium',
      test: async () => {
        const errors: string[] = [];
        const warnings: string[] = [];

        try {
          // Check contact form
          const contactForm = document.querySelector('form');
          if (contactForm) {
            const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');
            requiredFields.forEach((field, index) => {
              const label = contactForm.querySelector(`label[for="${field.id}"]`);
              if (!label) {
                warnings.push(`Required field ${index + 1} missing associated label`);
              }
            });

            const submitButton = contactForm.querySelector('button[type="submit"]');
            if (!submitButton) {
              errors.push('Contact form missing submit button');
            }
          }

          // Check form accessibility
          const formInputs = document.querySelectorAll('input, textarea, select');
          formInputs.forEach((input, index) => {
            const hasLabel = input.hasAttribute('aria-label') || 
                           input.hasAttribute('aria-labelledby') ||
                           document.querySelector(`label[for="${input.id}"]`);
            if (!hasLabel) {
              warnings.push(`Form input ${index + 1} missing accessibility label`);
            }
          });

        } catch (error) {
          errors.push(`Forms test error: ${(error as Error).message}`);
        }

        return {
          isValid: errors.length === 0,
          errors,
          warnings,
          component: 'forms-functionality',
          timestamp: new Date()
        };
      }
    });

    // Performance tests
    this.registerTest({
      name: 'performance-check',
      priority: 'medium',
      test: async () => {
        const errors: string[] = [];
        const warnings: string[] = [];

        try {
          // Check bundle size indicators
          const scriptTags = document.querySelectorAll('script[src]');
          if (scriptTags.length > 10) {
            warnings.push(`Large number of script tags: ${scriptTags.length}`);
          }

          // Check memory usage
          if ((performance as any).memory) {
            const memory = (performance as any).memory;
            const usedMB = Math.round(memory.usedJSHeapSize / 1024 / 1024);
            if (usedMB > 100) {
              warnings.push(`High memory usage: ${usedMB}MB`);
            }
          }

          // Check for console errors
          const originalError = console.error;
          let errorCount = 0;
          console.error = (...args) => {
            errorCount++;
            originalError.apply(console, args);
          };

          setTimeout(() => {
            console.error = originalError;
            if (errorCount > 0) {
              warnings.push(`Console errors detected: ${errorCount}`);
            }
          }, 1000);

        } catch (error) {
          errors.push(`Performance test error: ${(error as Error).message}`);
        }

        return {
          isValid: errors.length === 0,
          errors,
          warnings,
          component: 'performance-check',
          timestamp: new Date()
        };
      }
    });

    // Accessibility tests
    this.registerTest({
      name: 'accessibility-check',
      priority: 'medium',
      test: async () => {
        const errors: string[] = [];
        const warnings: string[] = [];

        try {
          // Check for alt text on images
          const images = document.querySelectorAll('img');
          images.forEach((img, index) => {
            if (!img.hasAttribute('alt')) {
              warnings.push(`Image ${index + 1} missing alt text`);
            }
          });

          // Check heading hierarchy
          const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
          if (headings.length === 0) {
            warnings.push('No heading elements found');
          }

          const h1Elements = document.querySelectorAll('h1');
          if (h1Elements.length === 0) {
            warnings.push('No H1 element found');
          } else if (h1Elements.length > 1) {
            warnings.push(`Multiple H1 elements found: ${h1Elements.length}`);
          }

          // Check button accessibility
          const buttons = document.querySelectorAll('button');
          buttons.forEach((button, index) => {
            const hasAccessibleName = button.textContent?.trim() ||
                                    button.hasAttribute('aria-label') ||
                                    button.hasAttribute('aria-labelledby');
            if (!hasAccessibleName) {
              warnings.push(`Button ${index + 1} missing accessible name`);
            }
          });

          // Check color contrast (basic check)
          const elements = document.querySelectorAll('*');
          let lowContrastCount = 0;
          elements.forEach((element) => {
            const styles = window.getComputedStyle(element);
            const color = styles.color;
            const backgroundColor = styles.backgroundColor;
            
            // Basic contrast check (simplified)
            if (color === 'rgb(128, 128, 128)' && backgroundColor === 'rgb(255, 255, 255)') {
              lowContrastCount++;
            }
          });

          if (lowContrastCount > 0) {
            warnings.push(`Potential low contrast elements: ${lowContrastCount}`);
          }

        } catch (error) {
          errors.push(`Accessibility test error: ${(error as Error).message}`);
        }

        return {
          isValid: errors.length === 0,
          errors,
          warnings,
          component: 'accessibility-check',
          timestamp: new Date()
        };
      }
    });
  }

  public registerTest(test: ComponentTest) {
    this.tests.set(test.name, test);
  }

  public async runTest(testName: string): Promise<ValidationResult> {
    const test = this.tests.get(testName);
    if (!test) {
      throw new Error(`Test '${testName}' not found`);
    }

    try {
      const result = await test.test();
      this.lastResults.set(testName, result);
      
      // Log result for debugging
      if (!result.isValid || result.warnings.length > 0) {
        console.log(`Validation result for ${testName}:`, result);
      }

      return result;
    } catch (error) {
      const errorResult: ValidationResult = {
        isValid: false,
        errors: [`Test execution failed: ${(error as Error).message}`],
        warnings: [],
        component: testName,
        timestamp: new Date()
      };
      
      this.lastResults.set(testName, errorResult);
      errorHandler.handleError(error as Error, 'medium', {
        context: `FunctionalityValidator.runTest.${testName}`
      });
      
      return errorResult;
    }
  }

  public async runAllTests(): Promise<ValidationResult[]> {
    const results: ValidationResult[] = [];
    
    // Run high priority tests first
    const highPriorityTests = Array.from(this.tests.values())
      .filter(test => test.priority === 'high')
      .map(test => test.name);
    
    for (const testName of highPriorityTests) {
      results.push(await this.runTest(testName));
    }

    // Then run medium and low priority tests
    const otherTests = Array.from(this.tests.values())
      .filter(test => test.priority !== 'high')
      .map(test => test.name);
    
    for (const testName of otherTests) {
      results.push(await this.runTest(testName));
    }

    return results;
  }

  public getLastResults(): Map<string, ValidationResult> {
    return new Map(this.lastResults);
  }

  public async generateValidationReport() {
    const results = await this.runAllTests();
    
    const summary = {
      totalTests: results.length,
      passedTests: results.filter(r => r.isValid).length,
      failedTests: results.filter(r => !r.isValid).length,
      totalErrors: results.reduce((sum, r) => sum + r.errors.length, 0),
      totalWarnings: results.reduce((sum, r) => sum + r.warnings.length, 0),
      timestamp: new Date()
    };

    const report = {
      summary,
      results,
      recommendations: this.generateRecommendations(results)
    };

    return report;
  }

  private generateRecommendations(results: ValidationResult[]): string[] {
    const recommendations: string[] = [];
    
    const failedTests = results.filter(r => !r.isValid);
    const highWarningTests = results.filter(r => r.warnings.length > 3);

    if (failedTests.length > 0) {
      recommendations.push(`${failedTests.length} critical functionality tests failed. Address these immediately.`);
    }

    if (highWarningTests.length > 0) {
      recommendations.push(`${highWarningTests.length} components have multiple warnings. Consider improvements.`);
    }

    const accessibilityResult = results.find(r => r.component === 'accessibility-check');
    if (accessibilityResult && accessibilityResult.warnings.length > 0) {
      recommendations.push('Accessibility improvements needed for better user experience.');
    }

    const performanceResult = results.find(r => r.component === 'performance-check');
    if (performanceResult && performanceResult.warnings.length > 0) {
      recommendations.push('Performance optimizations recommended.');
    }

    return recommendations;
  }

  public getTestNames(): string[] {
    return Array.from(this.tests.keys());
  }

  public destroy() {
    this.tests.clear();
    this.lastResults.clear();
  }
}

export const functionalityValidator = new FunctionalityValidator();
