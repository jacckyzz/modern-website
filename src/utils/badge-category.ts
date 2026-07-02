/**
 * Maps a skill / technology / role name to a Badge variant that matches
 * the portfolio color theme:
 *   · iot        (emerald)        — IoT / Solar / ThingsBoard / Node-RED / edge
 *   · analytics  (electric blue)  — Data / Dashboards / SQL / BI + Web Dev stack
 *   · ai         (neon purple)    — AI / ML / Python / OpenCV / Colab / DSA
 *   · default    (glass/ink)      — general engineering & tools
 *
 * Classification is keyword-based and case-insensitive so the same tool is
 * colored consistently wherever it appears (cards, skill grids, role chips).
 *
 * Category mapping follows the portfolio spec:
 *   IoT:        ThingsBoard, NodeRED, AWS IoT Core, Arduino IDE, LoRaWAN,
 *               MQTT, Zigbee, Embedded Systems
 *   Analytics:  SQL, Tableau, Power BI, MySQL, React.js, Node.js, MongoDB,
 *               TypeScript, HTML/CSS, JavaScript, Git, GitHub, VS Code
 *   AI:         Python, Machine Learning, AI, Data Structures
 */

export type CategoryVariant = 'iot' | 'analytics' | 'ai' | 'default';

const IOT_TOKENS = new Set<string>([
  'thingsboard',
  'node-red',
  'nodered',
  'aws iot core',
  'aws iot',
  'arduino ide',
  'arduino',
  'lorawan',
  'mqtt',
  'zigbee',
  'iot sensors',
  'iot platform',
  'iot platforms',
  'iot',
  'edge computing',
  'embedded systems',
  'microcontrollers',
  'sensors',
  'circuit design',
  'raspberry pi',
  'dynamodb',
  'aws lambda',
  'rule chains',
  'iot engineer',
  'gateway',
  'gateways',
  'cloud services',
  'wifi',
  'cellular',
  'azure iot',
  'internet of things',
]);

const ANALYTICS_TOKENS = new Set<string>([
  'sql',
  'tableau',
  'power bi',
  'mysql',
  'mongodb',
  'react.js',
  'react',
  'node.js',
  'node',
  'typescript',
  'html/css',
  'html',
  'css',
  'javascript',
  'js',
  'git',
  'github',
  'vs code',
  'vscode',
  'data visualization',
  'dashboard development',
  'dashboard',
  'dashboards',
  'data processing',
  'real-time data processing',
  'analytics',
  'real-time monitoring',
  'monitoring',
  'database management',
  'database design',
  'chart libraries',
  'anomaly detection',
  'performance optimization',
  'telemetry',
  'api integration',
  'web development',
  'c/c++',
  'c++',
  'c',
  'data analysis',
]);

const AI_TOKENS = new Set<string>([
  'python',
  'opencv',
  'google colab',
  'colab',
  'machine learning',
  'ai/ml',
  'ai',
  'ml',
  'tensorflow',
  'mathematical foundation of machine learning',
  'data structures',
  'real-time alerts',
  'artificial intelligence',
]);

export function badgeVariantFor(name: string): CategoryVariant {
  const key = name.trim().toLowerCase();
  if (IOT_TOKENS.has(key)) return 'iot';
  if (ANALYTICS_TOKENS.has(key)) return 'analytics';
  if (AI_TOKENS.has(key)) return 'ai';
  return 'default';
}
