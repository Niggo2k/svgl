/**
 * Converts SVG attributes to React-compatible format
 * e.g., clip-rule -> clipRule, class -> className
 */
export const convertSvgToReact = (svgCode: string): string => {
  return svgCode
    .replace(/class="/g, 'className="')
    .replace(/clip-rule="/g, 'clipRule="')
    .replace(/clip-path="/g, 'clipPath="')
    .replace(/fill-rule="/g, 'fillRule="')
    .replace(/stroke-width="/g, 'strokeWidth="')
    .replace(/stroke-linecap="/g, 'strokeLinecap="')
    .replace(/stroke-linejoin="/g, 'strokeLinejoin="')
    .replace(/stroke-dasharray="/g, 'strokeDasharray="')
    .replace(/stroke-dashoffset="/g, 'strokeDashoffset="')
    .replace(/stroke-miterlimit="/g, 'strokeMiterlimit="')
    .replace(/text-anchor="/g, 'textAnchor="')
    .replace(/xml:space="/g, 'xmlSpace="');
};

