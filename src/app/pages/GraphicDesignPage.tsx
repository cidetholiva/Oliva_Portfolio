import { useSearchParams } from 'react-router-dom';

import {
  GraphicDesignPage as ExistingGraphicDesignPage,
} from './GraphicDesignPageBase';

import { StudioAPage } from './StudioAPage(2)';
import { MICAPage } from './MICAPage';

export function GraphicDesignPage() {
  const [params] = useSearchParams();
  const client = params.get('client');

  if (client === 'studio-a') {
    return <StudioAPage />;
  }

  if (client === 'mica') {
    return <MICAPage />;
  }

  return <ExistingGraphicDesignPage />;
}