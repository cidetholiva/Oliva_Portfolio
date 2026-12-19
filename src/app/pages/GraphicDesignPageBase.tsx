import { useSearchParams } from 'react-router-dom';
import {
  GraphicDesignPage as ExistingGraphicDesignPage,
} from './GraphicDesignPageBase';

import { StudioAPage } from './StudioAPage(2)';

export function GraphicDesignPage() {
  const [params] = useSearchParams();

  return params.get('client') === 'studio-a'
    ? <StudioAPage />
    : <ExistingGraphicDesignPage />;
}