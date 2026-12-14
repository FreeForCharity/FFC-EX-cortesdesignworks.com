const aliases = {
  'page_id=64': './',
  'page_id=66': 'services/',
  'page_id=68': 'portfolio/',
  'page_id=70': 'testimonials/',
  'page_id=72': 'contact/',
  'page_id=61': 'hub/',
  'page_id=2': 'sample-page/',
  'p=64': './',
  'p=66': 'services/',
  'p=68': 'portfolio/',
  'p=70': 'testimonials/',
  'p=72': 'contact/',
  'p=61': 'hub/',
  'p=2': 'sample-page/',
  'p=1': '2025/03/13/hello-world/',
  'attachment_id=151':
    'wp-content/uploads/2025/03/1-33458256-06b3-4f1a-a7c5-7f5080a13f97-512x512.jpg',
  'attachment_id=148':
    'wp-content/uploads/2025/03/2-4793857b-611f-4562-93b5-63b66b893ca4-512x512.jpg',
  'attachment_id=138':
    'wp-content/uploads/2025/03/0-46d5e485-946c-4020-b88d-aa9eb19e0a12-512x512.jpg',
  'attachment_id=121':
    'wp-content/uploads/2025/03/0-68ae6450-7108-41ae-b225-047e7a005d38-800x1080.jpg',
  'attachment_id=118':
    'wp-content/uploads/2025/03/0-d3f59a10-2da3-4387-a989-c2d32c4f20a2-1080x600.jpg',
  'attachment_id=116':
    'wp-content/uploads/2025/03/0-660ddc51-9fe7-4333-ab78-225448ca297d-800x800.jpg',
  'attachment_id=113': 'wp-content/uploads/2025/03/new-portrait-8-800x800-1-1-800x800.jpg',
  'attachment_id=111': 'wp-content/uploads/2025/03/new-portrait-12-800x800-1-800x800.jpg',
  'attachment_id=106':
    'wp-content/uploads/2025/03/0-094b7e2e-46d9-40d6-af68-f1151fb95def-800x600.jpg',
  'attachment_id=104':
    'wp-content/uploads/2025/03/0-1a204731-d91b-4e23-adb2-38b5fb277aad-1080x600.jpg',
  'attachment_id=102':
    'wp-content/uploads/2025/03/0-987ccd3d-9cf3-4026-bc52-163e1eebec89-800x800.jpg',
  'attachment_id=90':
    'wp-content/uploads/2025/03/0-6683b022-af54-4823-996d-91f786e5be30-800x800.jpg',
  'attachment_id=88':
    'wp-content/uploads/2025/03/0-028e121e-5118-4c7a-b0f7-707e74b5cf5f-800x1080.jpg',
  'attachment_id=86':
    'wp-content/uploads/2025/03/0-09489e3d-b55d-4d9b-8482-e6079178008c-1080x600.jpg',
  'attachment_id=83': 'wp-content/uploads/2025/03/new-portrait-8-800x800-1-800x800.jpg',
  'attachment_id=81': 'wp-content/uploads/2025/03/new-portrait-7-800x800-1-800x800.jpg',
  'attachment_id=79':
    'wp-content/uploads/2025/03/0-d36c49c9-d40b-451e-b207-306eea6e0996-800x800.jpg',
  'attachment_id=77':
    'wp-content/uploads/2025/03/0-0bf2e101-095c-41a9-aa10-1ad6e64f5b3e-800x1080.jpg',
  'attachment_id=75':
    'wp-content/uploads/2025/03/0-d0f23514-d315-4f78-baff-dbf280d69913-1600x1080.jpg',
  'cat=1': 'category/uncategorized/',
  'author=1': 'author/admin/',
}
for (const [key, value] of new URLSearchParams(location.search)) {
  const alias = key + '=' + value
  if (Object.hasOwn(aliases, alias)) {
    location.replace(aliases[alias] + location.hash)
    break
  }
}
