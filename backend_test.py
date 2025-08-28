#!/usr/bin/env python3
"""
Backend API Tests for Portfolio Website
Tests all portfolio endpoints with proper assertions
"""

import requests
import json
import os
from datetime import datetime
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get the backend URL from frontend env
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://code-design-lens.preview.emergentagent.com')
API_BASE = f"{BACKEND_URL}/api"

print(f"Testing backend at: {API_BASE}")

def test_hero_endpoint():
    """Test GET /api/hero endpoint"""
    print("\n=== Testing GET /api/hero ===")
    
    try:
        response = requests.get(f"{API_BASE}/hero", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
        data = response.json()
        print(f"Response: {json.dumps(data, indent=2)}")
        
        # Verify required fields
        required_fields = ['name', 'tagline', 'roles', 'ctaPrimary', 'ctaSecondary']
        for field in required_fields:
            if field not in data:
                print(f"❌ FAILED: Missing field '{field}'")
                return False
        
        # Verify roles array contains expected values
        expected_roles = ["UI/UX Designer", "App Developer", "Photographer", "Data Science"]
        if data['roles'] != expected_roles:
            print(f"❌ FAILED: Expected roles {expected_roles}, got {data['roles']}")
            return False
            
        print("✅ PASSED: Hero endpoint working correctly")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: Exception occurred - {str(e)}")
        return False

def test_skills_endpoint():
    """Test GET /api/skills endpoint"""
    print("\n=== Testing GET /api/skills ===")
    
    try:
        response = requests.get(f"{API_BASE}/skills", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
        data = response.json()
        print(f"Number of skill categories: {len(data)}")
        
        # Verify it's a list
        if not isinstance(data, list):
            print(f"❌ FAILED: Expected list, got {type(data)}")
            return False
        
        # Verify expected skill keys
        expected_keys = ["flutter", "uiux", "ml", "photo"]
        found_keys = [skill['key'] for skill in data]
        
        for key in expected_keys:
            if key not in found_keys:
                print(f"❌ FAILED: Missing skill key '{key}'")
                return False
        
        # Verify each skill has numeric levels
        for skill in data:
            if 'items' not in skill:
                print(f"❌ FAILED: Skill '{skill['key']}' missing items")
                return False
                
            for item in skill['items']:
                if 'level' not in item or not isinstance(item['level'], int):
                    print(f"❌ FAILED: Skill item '{item['name']}' missing or invalid level")
                    return False
        
        print("✅ PASSED: Skills endpoint working correctly")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: Exception occurred - {str(e)}")
        return False

def test_projects_endpoint():
    """Test GET /api/projects endpoint"""
    print("\n=== Testing GET /api/projects ===")
    
    try:
        response = requests.get(f"{API_BASE}/projects", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
        data = response.json()
        print(f"Number of projects: {len(data)}")
        
        # Verify it's a list with 4 items
        if not isinstance(data, list) or len(data) != 4:
            print(f"❌ FAILED: Expected list with 4 items, got {type(data)} with {len(data)} items")
            return False
        
        # Verify expected project IDs
        expected_ids = ["skin-uiux", "shopping-flutter", "commute-ui", "cube-next"]
        found_ids = [project['id'] for project in data]
        
        for project_id in expected_ids:
            if project_id not in found_ids:
                print(f"❌ FAILED: Missing project ID '{project_id}'")
                return False
        
        # Verify shopping-flutter has links.github
        shopping_project = next((p for p in data if p['id'] == 'shopping-flutter'), None)
        if not shopping_project:
            print("❌ FAILED: shopping-flutter project not found")
            return False
            
        if 'links' not in shopping_project or not shopping_project['links'] or 'github' not in shopping_project['links']:
            print("❌ FAILED: shopping-flutter missing links.github")
            return False
            
        print(f"shopping-flutter github link: {shopping_project['links']['github']}")
        print("✅ PASSED: Projects endpoint working correctly")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: Exception occurred - {str(e)}")
        return False

def test_gallery_endpoint():
    """Test GET /api/gallery endpoint"""
    print("\n=== Testing GET /api/gallery ===")
    
    try:
        response = requests.get(f"{API_BASE}/gallery", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
        data = response.json()
        print(f"Number of gallery items: {len(data)}")
        
        # Verify it's a list with 4 items
        if not isinstance(data, list) or len(data) != 4:
            print(f"❌ FAILED: Expected list with 4 items, got {type(data)} with {len(data)} items")
            return False
        
        # Verify expected categories
        expected_categories = ["Portraits", "Events", "Animals", "Materialistic"]
        found_categories = [item['category'] for item in data]
        
        for category in expected_categories:
            if category not in found_categories:
                print(f"❌ FAILED: Missing gallery category '{category}'")
                return False
        
        print("✅ PASSED: Gallery endpoint working correctly")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: Exception occurred - {str(e)}")
        return False

def test_gallery_photos_endpoint():
    """Test GET /api/gallery/photos?category=Portraits endpoint"""
    print("\n=== Testing GET /api/gallery/photos?category=Portraits ===")
    
    try:
        response = requests.get(f"{API_BASE}/gallery/photos?category=Portraits", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            print(f"❌ FAILED: Expected 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
        data = response.json()
        print(f"Number of photos returned: {len(data)}")
        
        # Verify it's a list
        if not isinstance(data, list):
            print(f"❌ FAILED: Expected list, got {type(data)}")
            return False
        
        # Verify it has at least 3 items
        if len(data) < 3:
            print(f"❌ FAILED: Expected at least 3 items, got {len(data)}")
            return False
        
        # Verify each item has required fields: id, url, w, h, category=Portraits
        required_fields = ['id', 'url', 'w', 'h', 'category']
        for i, photo in enumerate(data):
            for field in required_fields:
                if field not in photo:
                    print(f"❌ FAILED: Photo {i} missing field '{field}'")
                    return False
            
            # Verify category is "Portraits"
            if photo['category'] != 'Portraits':
                print(f"❌ FAILED: Photo {i} has category '{photo['category']}', expected 'Portraits'")
                return False
            
            # Verify w and h are integers
            if not isinstance(photo['w'], int) or not isinstance(photo['h'], int):
                print(f"❌ FAILED: Photo {i} w or h is not an integer")
                return False
            
            # Verify url is a string and looks like a URL
            if not isinstance(photo['url'], str) or not photo['url'].startswith('http'):
                print(f"❌ FAILED: Photo {i} url is not a valid URL string")
                return False
        
        print(f"✅ PASSED: Gallery photos endpoint working correctly - returned {len(data)} portraits")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: Exception occurred - {str(e)}")
        return False

def test_contact_endpoint():
    """Test POST /api/contact endpoint"""
    print("\n=== Testing POST /api/contact ===")
    
    try:
        # Sample payload as requested
        payload = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "message": "I'm interested in your Flutter development services. Could we discuss a potential project?",
            "interest": "Flutter Development"
        }
        
        response = requests.post(f"{API_BASE}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 201:
            print(f"❌ FAILED: Expected 201, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
        data = response.json()
        print(f"Response: {json.dumps(data, indent=2)}")
        
        # Verify it echoes back the input data
        for key in payload:
            if key not in data or data[key] != payload[key]:
                print(f"❌ FAILED: Field '{key}' not echoed back correctly")
                return False
        
        # Verify it has id and createdAt
        if 'id' not in data:
            print("❌ FAILED: Missing 'id' field in response")
            return False
            
        if 'createdAt' not in data:
            print("❌ FAILED: Missing 'createdAt' field in response")
            return False
        
        # Verify createdAt is a valid datetime string
        try:
            datetime.fromisoformat(data['createdAt'].replace('Z', '+00:00'))
        except ValueError:
            print(f"❌ FAILED: Invalid createdAt format: {data['createdAt']}")
            return False
        
        print("✅ PASSED: Contact endpoint working correctly")
        return True
        
    except Exception as e:
        print(f"❌ FAILED: Exception occurred - {str(e)}")
        return False

def run_all_tests():
    """Run all backend tests"""
    print("🚀 Starting Backend API Tests")
    print("=" * 50)
    
    tests = [
        test_hero_endpoint,
        test_skills_endpoint,
        test_projects_endpoint,
        test_gallery_endpoint,
        test_gallery_photos_endpoint,  # New test added
        test_contact_endpoint
    ]
    
    results = []
    for test in tests:
        result = test()
        results.append(result)
    
    print("\n" + "=" * 50)
    print("📊 TEST SUMMARY")
    print("=" * 50)
    
    passed = sum(results)
    total = len(results)
    
    print(f"✅ Passed: {passed}/{total}")
    print(f"❌ Failed: {total - passed}/{total}")
    
    if passed == total:
        print("\n🎉 ALL TESTS PASSED!")
        return True
    else:
        print(f"\n⚠️  {total - passed} TESTS FAILED")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)