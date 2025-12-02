class AnalyticsService {
    trackEvent(eventName: string, properties: Record<string, any>) {
        // In a real app, you would send this to your analytics service
        // e.g., mixpanel.track(eventName, properties);
        console.log(`[Analytics] Event: ${eventName}`, properties);
    }

    reportError(error: Error, context: Record<string, any> = {}) {
        // In a real app, you would send this to an error tracking service
        // e.g., Sentry.captureException(error, { extra: context });
        console.error(`[Analytics] Error: ${error.message}`, {
            error,
            context,
        });
    }
}

// Export a singleton instance
export const analytics = new AnalyticsService();
