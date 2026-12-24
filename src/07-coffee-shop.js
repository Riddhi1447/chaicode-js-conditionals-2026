/**
 * ☕ Bean & Brew Cafe
 *
 * Bean & Brew, the cozy neighborhood cafe, wants to go digital! They
 * need a system that calculates the total price of a coffee order.
 * Here's their menu:
 *
 * Base price by size:
 *   - "small"  → $3.00
 *   - "medium" → $4.00
 *   - "large"  → $5.00
 *
 * Add-on for coffee type:
 *   - "regular"    → +$0.00
 *   - "latte"      → +$1.00
 *   - "cappuccino" → +$1.50
 *   - "mocha"      → +$2.00
 *
 * Optional extras:
 *   - whippedCream → +$0.50 (if true)
 *   - extraShot    → +$0.75 (if true)
 *
 * Rules:
 *   - If size is not "small", "medium", or "large", return -1
 *   - If type is not "regular", "latte", "cappuccino", or "mocha", return -1
 *   - Return the total price rounded to 2 decimal places
 *
 * @param {string} size - "small", "medium", or "large"
 * @param {string} type - "regular", "latte", "cappuccino", or "mocha"
 * @param {{ whippedCream?: boolean, extraShot?: boolean }} extras - Optional extras
 * @returns {number} Total price or -1 for invalid input
 */
export function calculateCoffeePrice(size, type, extras = {}) {
  let totalPrice = 0.0;
  switch (size) {
    case "small":
      switch (type) {
        case "latte":
          totalPrice = 3.0 + 1.0;
          break;
        case "cappuccino":
          totalPrice = 3.0 + 1.5;
          break;
        case "mocha":
          totalPrice = 3.0 + 2;
          break;
        case "regular":
          totalPrice = 3.0;
          break;

        default:
          totalPrice = -1;
          break;
      }
      break;

    case "medium":
      switch (type) {
        case "latte":
          totalPrice = 4.0 + 1.0;
          break;
        case "cappuccino":
          totalPrice = 4.0 + 1.5;
          break;
        case "mocha":
          totalPrice = 4.0 + 2;
          break;

        case "regular":
          totalPrice = 4.0;
          break;
          default:
            totalPrice = -1;
            break;
          }
          break;
          case "large":
            switch (type) {
              case "latte":
                totalPrice = 5.0 + 1.0;
                break;
                case "cappuccino":
                  totalPrice = 5.0 + 1.5;
                  break;
                  case "mocha":
                    totalPrice = 5.0 + 2;
                    break;
                    case "regular":
                      totalPrice = 5.0;
                      break;
                    
        default:
          totalPrice = -1;
          break;
      }
      break;

    default:
      return -1;
      break;
  }
  if (extras.extraShot) totalPrice += 0.75;
  if (extras.whippedCream) totalPrice += 0.5;

  return Number(totalPrice.toFixed(2));
}
