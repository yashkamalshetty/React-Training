# from selenium import webdriver
# from selenium.webdriver.common.by import By
# import time
# import json

# # Initialize the Selenium WebDriver
# driver = webdriver.Chrome()

# # Search query and other settings
# query = "laptop"
# data = []

# # Scrape data from multiple pages
# for i in range(1, 3):
#     driver.get(f"https://www.amazon.in/s?k={query}&page={i}&qid=1735322625&ref=sr_pg_2")
#     elems = driver.find_elements(By.CLASS_NAME, "puis-card-container")
#     print(f"{len(elems)} items found on page {i}")
    
#     for elem in elems:
#         try:
#             # Extract the outer HTML of the element
#             html = elem.get_attribute("outerHTML")
            
#             # Parse the HTML with BeautifulSoup
#             from bs4 import BeautifulSoup
#             soup = BeautifulSoup(html, 'html.parser')

#             # Extract the title
#             t = soup.find("h2")
#             title = t.get_text(strip=True) if t else "Title not found"

#             # Extract the price
#             p = soup.find("span", attrs={"class": 'a-price-whole'})
#             price = p.get_text(strip=True) if p else "Price not found"

#             # Extract the image URL
#             img = soup.find("img", attrs={"class": "s-image"})
#             image_url = img['src'] if img and 'src' in img.attrs else "Image not found"

#             # Extract the category


#             # Append the data to the list
#             data.append({
#                 "title": title,
#                 "price": price,
#                 "image": image_url
#             })
#         except Exception as e:
#             print(f"Error processing element: {e}")

#     time.sleep(2)

# # Close the driver
# driver.close()

# # Save the data to a JSON file
# with open("data.json", "w", encoding="utf-8") as f:
#     json.dump(data, f, ensure_ascii=False, indent=4)

# print("Scraping completed. Data saved to data.json.")


from selenium import webdriver
from selenium.webdriver.common.by import By
from bs4 import BeautifulSoup
import time
import json

# Initialize the Selenium WebDriver (direct, like your original code)
driver = webdriver.Chrome()

# Multiple product categories
queries = ["laptop", "headphones", "mobile", "shoes", "backpack", "smartwatch"]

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
                title = t.get_text(strip=True) if t else "Title not found"

                # Extract price
                p = soup.find("span", attrs={"class": 'a-price-whole'})
                price = p.get_text(strip=True) if p else "Price not found"

                # Extract image URL
                img = soup.find("img", {"class": "s-image"})
                image_url = img['src'] if img and 'src' in img.attrs else "Image not found"

                # Extract rating
                rating_tag = soup.find("span", {"class": "a-icon-alt"})
                rating = rating_tag.get_text(strip=True) if rating_tag else "Rating not found"

                # Extract review count
                reviews_tag = soup.find("span", {"class": "a-size-base"})
                reviews = reviews_tag.get_text(strip=True) if reviews_tag else "Reviews not found"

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

