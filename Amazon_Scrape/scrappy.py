from selenium import webdriver
from selenium.webdriver.common.by import By
from bs4 import BeautifulSoup
import time
import json

# Initialize the Selenium WebDriver (direct, like your original code)
driver = webdriver.Chrome()

# Multiple product categories
queries = ["Electronics", "Fashion & Apparel", "Health & Beauty", "Home & Living", "Toys", "Fitness & Outdoor", "Automotive & Accessories", "Pet Supplies"]

data = []
product_id = 1  # ID counter

print(">>> Running UPDATED SCRIPT <<<")

# Loop through each category
for query in queries:
    print(f"\n🔍 Scraping results for: {query}")
    category_count = 0  # Counter for products in this category

    for page in range(1, 3):  # scrape first 2 pages for each category
        if category_count >= 10:  # Stop if we already have 10 for this category
            break

        driver.get(f"https://www.amazon.in/s?k={query}&page={page}")
        elems = driver.find_elements(By.CLASS_NAME, "puis-card-container")
        print(f"Page {page}: {len(elems)} items found")

        for elem in elems:
            if category_count >= 10:  # Stop after 10 for this category
                break

            try:
                html = elem.get_attribute("outerHTML")
                soup = BeautifulSoup(html, 'html.parser')

                # Extract title
                t = soup.find("h2")
                if not t:
                    continue
                title = t.get_text(strip=True)

                # Extract price
                p = soup.find("span", attrs={"class": 'a-price-whole'})
                if not p:
                    continue
                price = p.get_text(strip=True).replace(",", "")

                # Extract image URL
                img = soup.find("img", {"class": "s-image"})
                if not img or 'src' not in img.attrs:
                    continue
                image_url = img['src']

                # Extract rating
                rating_tag = soup.find("span", {"class": "a-icon-alt"})
                if not rating_tag:
                    continue
                rating = rating_tag.get_text(strip=True)

                # Extract review count (remove commas)
                reviews_tag = soup.find("span", {"class": "a-size-base"})
                if not reviews_tag:
                    continue
                reviews = reviews_tag.get_text(strip=True).replace(",", "")

                # Append to data list with ID
                data.append({
                    "id": product_id,
                    "category": query,
                    "title": title,
                    "price": price,
                    "image": image_url,
                    "rating": rating,
                    "reviews": reviews
                })
                product_id += 1
                category_count += 1  # Increment category counter

            except Exception as e:
                print(f"Error processing element: {e}")

        time.sleep(2)  # Delay between pages

# Close the driver
driver.close()

# Save the data to a JSON file
with open("data.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=4)

print(f"\n✅ Scraping completed. {len(data)} products saved to data.json")
