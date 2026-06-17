import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import os

# Set style
sns.set_theme(style="whitegrid")

# Create directory for plots if it doesn't exist
output_dir = "analytics_plots"
if not os.path.exists(output_dir):
    os.makedirs(output_dir)

# Load datasets
crop_data = pd.read_csv("data/crop_data.csv")
yield_data = pd.read_csv("data/yield_data.csv")

# 1. Crop Distribution
plt.figure(figsize=(12, 6))
sns.countplot(data=crop_data, x='label', palette='viridis')
plt.title('Distribution of Crops in Dataset')
plt.xticks(rotation=45)
plt.tight_layout()
plt.savefig(os.path.join(output_dir, 'crop_distribution.png'))
plt.close()

# 2. Environmental Factors Distribution
fig, axes = plt.subplots(2, 2, figsize=(15, 10))
sns.histplot(crop_data['temperature'], kde=True, ax=axes[0, 0], color='orange')
axes[0, 0].set_title('Temperature Distribution')
sns.histplot(crop_data['humidity'], kde=True, ax=axes[0, 1], color='blue')
axes[0, 1].set_title('Humidity Distribution')
sns.histplot(crop_data['ph'], kde=True, ax=axes[1, 0], color='green')
axes[1, 0].set_title('pH Distribution')
sns.histplot(crop_data['rainfall'], kde=True, ax=axes[1, 1], color='cyan')
axes[1, 1].set_title('Rainfall Distribution')
plt.tight_layout()
plt.savefig(os.path.join(output_dir, 'environmental_factors.png'))
plt.close()

# 3. Yield Correlations
plt.figure(figsize=(10, 8))
# Exclude Crop_Type from correlation if it's too categorical, but keep for now
corr = yield_data[['Area', 'Rainfall', 'Fertilizer', 'Yield']].corr()
sns.heatmap(corr, annot=True, cmap='coolwarm', fmt=".2f")
plt.title('Correlation Matrix for Yield Factors')
plt.tight_layout()
plt.savefig(os.path.join(output_dir, 'yield_correlations.png'))
plt.close()

# 4. Rainfall vs Yield
plt.figure(figsize=(10, 6))
sns.scatterplot(data=yield_data, x='Rainfall', y='Yield', hue='Crop_Type', palette='deep', alpha=0.6)
plt.title('Impact of Rainfall on Crop Yield')
plt.tight_layout()
plt.savefig(os.path.join(output_dir, 'rainfall_vs_yield.png'))
plt.close()

print(f"Analytics complete. Plots saved to '{output_dir}' directory.")
