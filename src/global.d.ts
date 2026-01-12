// declare module '@yaireo/tagify';
// declare module '@yaireo/tagify/dist/react.tagify';
declare module 'react-horizontal-timeline';
declare module 'react-read-more-read-less';
declare module 'rxjs';
declare module 'rxjs/operators';
declare module 'react-lazy-load-image-component';
declare module 'react-dropdown-select';
declare module 'crypto-js';
declare module 'file-saver';
declare module 'use-react-screenshot'
declare module 'react-loading-skeleton';
declare module 'react-window';
// declare module 'react-cropper';
declare module "react-cropper" {
    import * as React from "react";
    // Declare the ReactCropperElement type as 'any' for now
    export type ReactCropperElement = any;
    // Export the Cropper component with CropperProps
    const Cropper: React.FC<CropperProps>;
    export default Cropper;
}

declare global {
    interface Window {
      google: any;
    }
  }
  