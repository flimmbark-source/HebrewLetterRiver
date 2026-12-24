import React from 'react';
import PropTypes from 'prop-types';
import { useLocalization } from '../context/LocalizationContext.jsx';

function LoadErrorMessage({ featureName }) {
  const { t } = useLocalization();
  return featureName
    ? t('ui.featureErrorBoundary.unableToLoad', 'Unable to load {{feature}}', { feature: featureName })
    : t('ui.featureErrorBoundary.unableToLoadFeature', 'Unable to load this feature');
}

function RetryLabel() {
  const { t } = useLocalization();
  return t('ui.featureErrorBoundary.tryAgain', 'Try again');
}

LoadErrorMessage.propTypes = {
  featureName: PropTypes.string
};

/**
 * Feature-level Error Boundary
 * Lighter weight error boundary for non-critical features
 */
class FeatureErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error(`[FeatureErrorBoundary: ${this.props.featureName}]`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Hide feature silently if configured
      if (this.props.silent) {
        return null;
      }

      // Show minimal error UI
      return (
        <div className="p-4 bg-slate-800/50 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-400 text-center">
            {this.props.message || <LoadErrorMessage featureName={this.props.featureName} />}
          </p>
          {this.props.showRetry && (
            <button
              onClick={() => this.setState({ hasError: false, error: null })}
              className="mt-2 w-full text-xs text-cyan-400 hover:text-cyan-300"
            >
              <RetryLabel />
            </button>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

FeatureErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  featureName: PropTypes.string,
  message: PropTypes.string,
  silent: PropTypes.bool,
  showRetry: PropTypes.bool
};

export default FeatureErrorBoundary;
