import { SocialProvider } from './SocialProvider';
import { DemoInstagramProvider } from './DemoInstagramProvider';
import { MetaInstagramProvider } from './MetaInstagramProvider';

export function getSocialProvider(): SocialProvider {
  const isDemo = process.env.DEMO_MODE === 'true' || !process.env.META_APP_SECRET;
  if (isDemo) {
    return new DemoInstagramProvider();
  }
  return new MetaInstagramProvider();
}
