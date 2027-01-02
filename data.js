// Edit this file to change the site's details, designs and size charts.
const PHONE = '601135140195'; // WhatsApp number, with 60 in front and no spaces
const PHONE_TEXT = '011-3514 0195';
const MIN_ORDER = 5; // pieces; also written in index.html

// January promo. Jersey prices also go into the calculator. Corporate is [name, promo price, normal price]. It switches itself off after the end time, Malaysia time.
// The minimum, the end date and the "dari" prices are also written in index.html.
const PROMO = {
  ends: '2027-01-31T23:59:59+08:00', min: 10,
  jersey: { 'Short sleeve': 32, '3/4 sleeve': 35, 'Long sleeve': 37, 'Muslimah': 42 },
  corporate: [['Lengan pendek', 65, 75], ['Lengan panjang', 70, 80], ['Muslimah', 75, 85]],
};

// Our own designs. Colours of one design have codes in a row: DL13, DL14, DL15, DL16.
// Photos are img/designs/dl13.webp and so on.
const DESIGNS = [
  ['Class', 'DL', 1, ['Navy #1b2f63']],
  ['Class', 'DL', 2, ['Cream #e6dcc4']],
  ['Class', 'DL', 3, ['Green #15382b']],
  ['Class', 'DL', 4, ['Black #1d1d20']],
  ['Class', 'DL', 5, ['Teal #114b4b']],
  ['Class', 'DL', 6, ['Plum #5c2342']],
  ['Class', 'DL', 7, ['Charcoal #2a2c31']],
  ['Class', 'DL', 8, ['Blue #253c86']],
  ['Class', 'DL', 33, ['Navy #16225a', 'Maroon #4c1420', 'Green #12402c', 'Black #1c1d22']],
  ['Sport', 'DL', 9, ['Black #111214']],
  ['Sport', 'DL', 10, ['White #f1f1ee']],
  ['Sport', 'DL', 11, ['Purple #2f1d5c']],
  ['Sport', 'DL', 12, ['White and blue #2f55b8']],
  ['Sport', 'DL', 13, ['Blue #1f3a8c', 'Maroon #7a1c2e', 'Green #14623f', 'Purple #4a2480']],
  ['Club', 'DL', 17, ['Black #151518']],
  ['Club', 'DL', 18, ['Army green #55663a']],
  ['Club', 'DL', 19, ['Midnight #1b1630']],
  ['Club', 'DL', 20, ['Green #1c5238']],
  ['Club', 'DL', 21, ['Pink #e29ab4', 'Blue #8fb4e0', 'Purple #b79be0', 'Green #a5d6b4']],
  ['Floral', 'DL', 25, ['Cream #efe3cd', 'Navy #1a2340']],
  ['Floral', 'DL', 27, ['Blue #246a86', 'Plum #7c3a72']],
  ['Family Day', 'DL', 29, ['Cream and green #1f7a66']],
  ['Family Day', 'DL', 30, ['Mint #bfe0d6']],
  ['Family Day', 'DL', 31, ['White and blue #2450a0']],
  ['Family Day', 'DL', 32, ['Teal #12505a']],
];

// Work shirts, shown under More products. Photos are img/designs/km01.webp and so on.
const SHIRTS = [['KM01', 'navy songket'], ['KM02', 'maroon songket'], ['KM03', 'green songket'], ['KM04', 'purple songket'], ['KM05', 'teal lines'], ['KM06', 'grey and orange'], ['KM07', 'blue hexagon']];

// Selling prices in RM per piece, with a round neck or V-neck and standard fabric.
const PRICES = {
  'Short sleeve': 35, '3/4 sleeve': 38, 'Long sleeve': 40, 'Muslimah': 45, 'Singlet': 30,
  'Kids short sleeve': 30, 'Kids long sleeve': 35, 'Kids Muslimah': 40, 'Kids singlet': 27,
};
const CUTS = Object.keys(PRICES);

// Extra RM per piece. Anything not listed here is included in the price.
const EXTRA = {
  'Round neck stub': 10, 'Round neck cross': 10, 'Round neck zip': 10, 'Round neck 2 button': 10,
  'Collar button': 5, 'Collar box placket': 5, 'Mandarin button': 5, 'Mandarin hidden button': 5,
  'Collar no button': 10, 'Collar 1 button': 10, 'Collar 2 button': 10, 'Mandarin zip': 10, 'Collar zip': 10,
  'Retro, no insert': 5, 'Retro': 6, 'Retro V-line': 6, 'Retro end': 6, 'Retro cross': 6,
  'Collar Barbos': 10, 'Henley stub': 10, 'Collar loop': 10, 'Double cross V-neck': 18, 'Collar lace': 18,
  'V-neck outer': 10, 'V-neck outer end': 10, 'V-neck stub': 10, 'V-neck diamond': 18, 'V-neck diamond outer': 18, 'V-neck double layer': 18,
  'RJPK': 4, 'Diamond': 4,
  'PK': 10, 'PU diamond': 10, 'Diamond V2': 10, 'Jacquard': 10, 'Waffle': 10, 'Micro lattice': 10, 'Vertical zigzag': 10, 'Popcorn': 10,
  'Jacquard V2': 12, 'Beg mesh': 12, 'Square': 12, 'Cloudy': 12, 'Zinc': 12, 'Contour': 12, 'Wire': 12, 'Planet': 12,
  'Tricot': 10, 'Lycra': 18, 'Fleece': 18,
  'Oversize 1–2 sizes': 10, 'Oversize 3 sizes': 15, 'Raglan': 15, 'Baseball': 10, 'Rugby raglan': 10, 'NFL': 30,
};
const FITS = ['Regular', 'Slim fit', 'Oversize 1–2 sizes', 'Oversize 3 sizes', 'Raglan', 'Baseball', 'NFL', 'Rugby raglan'];

// Photos are img/necks/0.webp, 1.webp and so on, in this order.
const NECKS = {
  'Round and V-neck': ['Round neck', 'V-neck', 'V-neck cross', 'V-neck end', 'Round neck stub', 'Round neck cross', 'Round neck zip', 'Round neck 2 button'],
  'Collar': ['Collar button', 'Collar box placket', 'Mandarin button', 'Mandarin hidden button', 'Collar no button', 'Collar 1 button', 'Collar 2 button', 'Mandarin zip', 'Collar zip'],
  'Retro collar': ['Retro, no insert', 'Retro', 'Retro V-line', 'Retro end', 'Retro cross'],
  'Trendy': ['Collar Barbos', 'Henley stub', 'Collar loop', 'Double cross V-neck', 'Collar lace', 'V-neck outer', 'V-neck outer end', 'V-neck stub', 'V-neck diamond', 'V-neck diamond outer', 'V-neck double layer'],
};

// Photos are img/fabrics/0.webp and so on. Weight is in GSM.
const FABRICS = [
  ['Eyelet', '165–170', 'Standard'], ['Mini eyelet', '165–170', 'Standard'], ['RJPK', '175–190', 'Standard'], ['PK', '155–160', 'Premium'],
  ['Interlock', '155–160', 'Standard'], ['Diamond', '160–165', 'Standard'], ['PU diamond', '140–155', 'Premium'], ['Diamond V2', '175–180', 'Premium'],
  ['Jacquard', '140–145', 'Premium'], ['Jacquard V2', '160–165', 'Premium'], ['Waffle', '150–155', 'Premium'], ['Micro lattice', '135–140', 'Premium'],
  ['Vertical zigzag', '175–180', 'Premium'], ['Popcorn', '155–160', 'Premium'], ['Beg mesh', '225–230', 'Premium'], ['Square', '150–155', 'Premium'],
  ['Cloudy', '170–175', 'Premium'], ['Zinc', '160–165', 'Premium'], ['Contour', '160–165', 'Premium'], ['Wire', '150–155', 'Premium'],
  ['Planet', '150', 'Premium'], ['Lycra', '240–280', 'Heavy'], ['Fleece', '240–280', 'Heavy'], ['Tricot', '200–220', 'Heavy'],
];

// One row per size, values in the same order as the column names. Inches.
const TOP = 'Size,Length,Chest,Shoulder,Short sleeve,Long sleeve';
const CHARTS = {
  'Regular': [TOP, 'XS 25 36 15 8 22', 'S 26 38 16 8.5 22.5', 'M 27 40 17 9 23', 'L 28 42 18 9.5 23.5', 'XL 29 44 19 10 23.5', '2XL 29 46 20 10.5 24', '3XL 30 48 21 11 24', '4XL 31 50 22 11.5 24.5', '5XL 32 52 23 12 24.5', '6XL 33 54 24 12.5 25', '7XL 34 56 25 13 25', '8XL 35 58 26 13.5 25.5', '9XL 36 60 27 14 25.5', '10XL 37 62 28 14.5 26', '11XL 37 64 29 15 26', '12XL 38 66 30 15.5 26.5', '13XL 39 68 31 16 26.5', '14XL 39 70 32 16.5 27', '15XL 40 70 32 16.5 27'],
  'Slim fit': [TOP, 'XS 25 34 15 7.5 22', 'S 26 36 16 8 22.5', 'M 27 38 17 8.5 23', 'L 28 40 18 9 23.5', 'XL 29 42 19 9.5 23.5', '2XL 29 44 20 10 24', '3XL 30 46 21 10.5 24', '4XL 31 48 22 11 24.5', '5XL 32 50 23 11.5 24.5', '6XL 33 52 24 12 25', '7XL 34 54 25 12.5 25', '8XL 35 56 26 13 25.5'],
  'Muslimah': ['Size,Length,Chest,Shoulder,Long sleeve', 'XS 30 36 15 22', 'S 31 38 16 22.5', 'M 32 40 17 23', 'L 33 42 18 23.5', 'XL 34 44 19 24', '2XL 35 46 20 24.5', '3XL 36 48 21 25', '4XL 37 50 22 25.5', '5XL 38 52 23 26', '6XL 39 54 24 26.5', '7XL 40 56 25 27', '8XL 41 58 26 27.5'],
  'Kids': [TOP, '22_(6–12m) 17 28 11.5 5.5 16', '24_(1–2y) 18 29 12 6 16.5', '26_(3–4y) 19 30 12.5 6 17', '28_(5–6y) 20 31 13 6.5 17.5', '30_(7–8y) 21 32 13.5 6.5 18', '32_(9–10y) 22 33 14 7 18.5', '34_(11–12y) 23 34 14.5 7.5 19'],
  'Kids Muslimah': ['Size,Length,Chest,Shoulder,Long sleeve', '22 21 28 11.5 16', '24 22 29 12 16.5', '26 23 30 12.5 17', '28 24 31 13 17.5', '30 25 32 13.5 18', '32 26 33 14 18.5', '34 27 34 14.5 19'],
  'Shorts': ['Size,Length,Waist (stretch),Hip', 'XS 15.5 36 36', 'S 16.5 38 38', 'M 17.5 40 40', 'L 18.5 42 42', 'XL 19.5 44 44', '2XL 20.5 46 46', '3XL 21.5 48 48', '4XL 22.5 50 50', '5XL 23.5 52 52', '6XL 24.5 54 54', '7XL 25.5 56 56', '8XL 26.5 58 58'],
};
