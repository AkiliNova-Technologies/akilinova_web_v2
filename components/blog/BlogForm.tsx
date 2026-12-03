"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  IconAlertCircle,
  IconCheck,
  IconInfoCircle,
  IconPlus,
  IconX,
} from "@tabler/icons-react";

import Button from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { RichTextEditor } from "@/components/editor/rich-text-editor";
import { MediaSelectorDialog } from "@/components/media/media-selector-dialog";
import { useMedia } from "@/hooks/use-media";
import type { BlogPost } from "@/types/blog";
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "../ui/number-field";
import { useBlogCategories } from "@/hooks/use-blog-categories"

export type BlogFormPayload = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string | null;
  categoryIds: string[];
  tags: string[];
  readTime: number;
  publishedAt?: string | null;
  isPublished: boolean;
  isFeatured: boolean;
  allowComments: boolean;
  metaDescription?: string | null;
  metaKeywords: string[];
  canonicalUrl?: string | null;
  seoTitle?: string | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

type BlogCategory = {
  id: string;
  name: string;
  slug: string;
};

interface BlogFormProps {
  mode: "create" | "edit";
  title: string;
  description: string;
  submitLabel: string;
  initialData?: BlogPost | null;
  onCancel: () => void;
  onSubmit: (payload: BlogFormPayload) => void | Promise<void>;
}

const emptyForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  featuredImage: "",
  categories: [] as BlogCategory[],
  tags: [] as string[],
  readTime: 5,
  publishedAt: new Date().toISOString().split("T")[0],
  isPublished: false,
  isFeatured: false,
  metaDescription: "",
  metaKeywords: [] as string[],
  allowComments: true,
  canonicalUrl: "",
  seoTitle: "",
};

export function BlogForm({
  mode,
  title,
  description,
  submitLabel,
  initialData,
  onCancel,
  onSubmit,
}: BlogFormProps) {
  const { assets: mediaAssets = [] } = useMedia();
  const { categories: blogCategories, loading: categoriesLoading } =
  useBlogCategories();

  const [formData, setFormData] = useState(emptyForm);
  const [activeTab, setActiveTab] = useState("basic");
  const [contentMode, setContentMode] = useState<"editor" | "preview">(
    "editor",
  );
  const [tagInput, setTagInput] = useState("");
  const [keywordInput, setKeywordInput] = useState("");
  const [requiredFields, setRequiredFields] = useState({
    title: false,
    slug: false,
    excerpt: false,
    content: false,
  });

  useEffect(() => {
    if (!initialData) {
      setFormData(emptyForm);
      return;
    }

    setFormData({
      title: initialData.title || "",
      slug: initialData.slug || "",
      excerpt: initialData.excerpt || "",
      content: initialData.content || "",
      featuredImage: initialData.featuredImage || "",
      categories: initialData.categories || [],
      tags: initialData.tags || [],
      readTime: initialData.readTime || 5,
      publishedAt: initialData.publishedAt
        ? new Date(initialData.publishedAt).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      isPublished: Boolean(initialData.isPublished),
      isFeatured: Boolean(initialData.isFeatured),
      metaDescription: initialData.metaDescription || "",
      metaKeywords: initialData.metaKeywords || [],
      allowComments: initialData.allowComments ?? true,
      canonicalUrl: initialData.canonicalUrl || "",
      seoTitle: initialData.seoTitle || "",
    });
  }, [initialData]);

  const generateSlug = () => {
    const slug = formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    setFormData({ ...formData, slug });
  };

  const validateForm = () => {
    const errors = {
      title: !formData.title.trim(),
      slug: !formData.slug.trim(),
      excerpt: !formData.excerpt.trim(),
      content: !formData.content.trim(),
    };

    setRequiredFields(errors);

    if (Object.values(errors).some(Boolean)) {
      setActiveTab(
        errors.title || errors.slug || errors.excerpt ? "basic" : "content",
      );
      return false;
    }

    return true;
  };

  const validateTab = (tab: string) => {
    const errors = { ...requiredFields };

    if (tab === "basic") {
      errors.title = !formData.title.trim();
      errors.slug = !formData.slug.trim();
      errors.excerpt = !formData.excerpt.trim();
    }

    setRequiredFields(errors);
    return Object.values(errors).every((error) => !error);
  };

  const handleTabChange = (value: string) => {
    if (validateTab(activeTab)) {
      setActiveTab(value);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) return;

    await onSubmit({
      title: formData.title.trim(),
      slug: formData.slug.trim(),
      excerpt: formData.excerpt.trim(),
      content: formData.content.trim(),
      featuredImage: formData.featuredImage || null,
      categoryIds: formData.categories.map((category) => category.id),
      tags: formData.tags,
      readTime: formData.readTime,
      publishedAt: formData.isPublished
        ? new Date(formData.publishedAt).toISOString()
        : null,
      isPublished: formData.isPublished,
      isFeatured: formData.isFeatured,
      allowComments: formData.allowComments,
      metaDescription: formData.metaDescription || null,
      metaKeywords: formData.metaKeywords,
      canonicalUrl: formData.canonicalUrl || null,
      seoTitle: formData.seoTitle || null,
      status: formData.isPublished ? "PUBLISHED" : "DRAFT",
    });

    if (mode === "create") {
      setFormData(emptyForm);
      setActiveTab("basic");
    }
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (!tag || formData.tags.includes(tag)) return;

    setFormData({ ...formData, tags: [...formData.tags, tag] });
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((item) => item !== tag),
    });
  };

  const addKeyword = () => {
    const keyword = keywordInput.trim();
    if (!keyword || formData.metaKeywords.includes(keyword)) return;

    setFormData({
      ...formData,
      metaKeywords: [...formData.metaKeywords, keyword],
    });
    setKeywordInput("");
  };

  const removeKeyword = (keyword: string) => {
    setFormData({
      ...formData,
      metaKeywords: formData.metaKeywords.filter((item) => item !== keyword),
    });
  };


  return (
    <form onSubmit={handleSubmit}>
      <SheetHeader className="border-b px-6 py-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-4">
              <SheetTitle className="text-2xl font-bold">{title}</SheetTitle>
              <Badge variant={formData.isPublished ? "default" : "secondary"}>
                {formData.isPublished ? "Published" : "Draft"}
              </Badge>
            </div>
            <SheetDescription className="mt-1">{description}</SheetDescription>
          </div>
        </div>
      </SheetHeader>

      <div className="border-b px-6 py-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="seo">SEO</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <ScrollArea className="h-[calc(100vh-240px)] px-6 py-4">
        <Tabs
          value={activeTab}
          onValueChange={handleTabChange}
          className="w-full"
        >
          {/* Basic Information Tab */}
          <TabsContent value="basic" className="space-y-6 mt-0">
            <CardSection
              title="Post Information"
              description="Basic details about your blog post"
            >
              <div className="space-y-4">
                <InputGroup>
                  <FieldLabel
                    htmlFor="title"
                    required
                    tooltip="The main title of your blog post"
                  >
                    Post Title
                  </FieldLabel>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => {
                      setFormData({ ...formData, title: e.target.value });
                      setRequiredFields((prev) => ({
                        ...prev,
                        title: !e.target.value.trim(),
                      }));
                    }}
                    placeholder="Getting Started with React 18"
                    className={
                      requiredFields.title
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }
                  />
                  {requiredFields.title && (
                    <p className="text-xs text-red-500">
                      Post title is required
                    </p>
                  )}
                </InputGroup>

                <InputGroup>
                  <div className="flex items-center justify-between">
                    <FieldLabel
                      htmlFor="slug"
                      required
                      tooltip="URL-friendly version of your title"
                    >
                      URL Slug
                    </FieldLabel>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={generateSlug}
                    >
                      Generate from title
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <Input
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            slug: e.target.value,
                          });
                          setRequiredFields((prev) => ({
                            ...prev,
                            slug: !e.target.value.trim(),
                          }));
                        }}
                        placeholder="getting-started-with-react-18"
                        className={
                          requiredFields.slug
                            ? "border-red-500 focus-visible:ring-red-500"
                            : ""
                        }
                      />
                    </div>
                  </div>
                  {requiredFields.slug && (
                    <p className="text-xs text-red-500">URL slug is required</p>
                  )}
                </InputGroup>

                <InputGroup>
                  <FieldLabel
                    htmlFor="excerpt"
                    required
                    tooltip="Brief summary that appears in blog listings"
                  >
                    Excerpt
                  </FieldLabel>
                  <Textarea
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) => {
                      setFormData({ ...formData, excerpt: e.target.value });
                      setRequiredFields((prev) => ({
                        ...prev,
                        excerpt: !e.target.value.trim(),
                      }));
                    }}
                    placeholder="A brief summary of your blog post (1-2 sentences)"
                    rows={3}
                    className={
                      requiredFields.excerpt
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }
                  />
                  {requiredFields.excerpt && (
                    <p className="text-xs text-red-500">Excerpt is required</p>
                  )}
                </InputGroup>

                <InputGroup>
                  <FieldLabel
                    htmlFor="featuredImage"
                    tooltip="Main image that represents your blog post"
                  >
                    Featured Image URL
                  </FieldLabel>
                  <Card className="overflow-hidden rounded-2xl p-0">
                    <CardContent className="space-y-4 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">Featured Image</h4>
                          <p className="text-sm text-muted-foreground">
                            Select an image from the media library.
                          </p>
                        </div>

                        <MediaSelectorDialog
                          assets={mediaAssets}
                          value={formData.featuredImage}
                          triggerLabel="Choose Image"
                          onSelect={(asset) =>
                            setFormData({
                              ...formData,
                              featuredImage: asset.url,
                            })
                          }
                        />
                      </div>

                      {formData.featuredImage && (
                        <div className="relative h-56 overflow-hidden rounded-xl border">
                          <Image
                            src={formData.featuredImage}
                            alt="Featured image"
                            fill
                            sizes="800px"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </InputGroup>

                <InputGroup>
                  <FieldLabel htmlFor="readTime">
                    Estimated Read Time (minutes)
                  </FieldLabel>

                  <NumberField id="readTime" defaultValue={5} min={1} max={100} value={formData.readTime} onValueChange={(value) => setFormData({ ...formData, readTime: value ?? 5 })}>
                    <NumberFieldGroup>
                      <NumberFieldInput className="text-left" />
                      <NumberFieldDecrement className="rounded-none! text-gray-500 hover:text-gray-800" />
                      <NumberFieldIncrement className="text-gray-500 hover:text-gray-800" />
                    </NumberFieldGroup>
                  </NumberField>
                </InputGroup>
              </div>
            </CardSection>

            <CardSection
              title="Categories & Tags"
              description="Organize the post so it is easier to discover and filter."
            >
              <div className="space-y-5">
                <InputGroup>
                  <FieldLabel>Categories</FieldLabel>

                  <Select
                    onValueChange={(value) => {
  const category = blogCategories.find((item) => item.id === value)

  if (
    category &&
    !formData.categories.some((selected) => selected.id === category.id)
  ) {
    setFormData({
      ...formData,
      categories: [
        ...formData.categories,
        {
          id: category.id,
          name: category.name,
          slug: category.slug,
        },
      ],
    })
  }
}}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue
  placeholder={
    categoriesLoading ? "Loading categories..." : "Add a category"
  }
/>
                    </SelectTrigger>

                    <SelectContent>
                      {blogCategories
  .filter(
    (category) =>
      !formData.categories.some((selected) => selected.id === category.id)
  )
  .map((category) => (
    <SelectItem key={category.id} value={category.id}>
      {category.name}
    </SelectItem>
  ))}
                    </SelectContent>
                  </Select>

                  <div className="min-h-16 rounded-md border bg-muted/30 p-3">
                    {formData.categories.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {formData.categories.map((category) => (
                          <Badge
                            key={category.id}
                            variant="secondary"
                            className="rounded-full px-3 py-1"
                          >
                            {category.name}

                            <button
                              type="button"
                              onClick={() =>
                                setFormData({
                                  ...formData,
                                  categories: formData.categories.filter(
                                    (c) => c.id !== category.id,
                                  ),
                                })
                              }
                              className="ml-2 rounded-full hover:text-destructive"
                            >
                              <IconX size={13} />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No categories selected yet.
                      </p>
                    )}
                  </div>
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Tags</FieldLabel>

                  <div className="flex gap-2">
                    <Input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      placeholder="Type a tag and press Enter"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                      className=""
                    />

                    <Button type="button" onClick={addTag} variant="outline">
                      <IconPlus size={16} />
                      Add
                    </Button>
                  </div>

                  <div className="min-h-16 rounded-md border bg-muted/30 p-3">
                    {formData.tags.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {formData.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="rounded-full px-3 py-1"
                          >
                            #{tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="ml-2 rounded-full hover:text-destructive"
                            >
                              <IconX size={13} />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        No tags added yet.
                      </p>
                    )}
                  </div>
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6 mt-0">
            <CardSection
              title="Blog Content"
              description="Write and preview your blog post content."
            >
              <div className="space-y-4">
                <Tabs
                  value={contentMode}
                  onValueChange={(value) =>
                    setContentMode(value as "editor" | "preview")
                  }
                >
                  <TabsList>
                    <TabsTrigger value="editor">Editor</TabsTrigger>
                    <TabsTrigger value="preview">Preview</TabsTrigger>
                  </TabsList>
                </Tabs>

                {contentMode === "editor" ? (
                  <InputGroup>
                    <FieldLabel htmlFor="content" required>
                      Content
                    </FieldLabel>

                    <RichTextEditor
                      value={formData.content}
                      mediaAssets={mediaAssets}
                      onChange={(value) => {
                        setFormData({ ...formData, content: value });
                        setRequiredFields((prev) => ({
                          ...prev,
                          content: !value.trim(),
                        }));
                      }}
                    />

                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {formData.content.length.toLocaleString()} characters
                      </span>
                      <span>HTML supported</span>
                    </div>
                  </InputGroup>
                ) : (
                  <div className="overflow-hidden rounded-2xl border bg-background">
                    <div className="border-b bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                      Preview: /blog/{formData.slug || "new-post"}
                    </div>

                    <div className="max-h-[560px] overflow-y-auto p-6">
                      {formData.content.trim() ? (
                        <article
                          className="prose prose-sm max-w-none dark:prose-invert"
                          dangerouslySetInnerHTML={{
                            __html: formData.content,
                          }}
                        />
                      ) : (
                        <div className="flex min-h-60 items-center justify-center rounded-xl border border-dashed text-center">
                          <div>
                            <p className="text-sm font-medium">
                              Nothing to preview yet
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Add content in the editor tab first.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardSection>
          </TabsContent>

          {/* SEO Tab */}
          <TabsContent value="seo" className="space-y-6 mt-0">
            <CardSection
              title="Search Engine Optimization"
              description="Optimize your post for search engines"
            >
              <div className="space-y-4">
                <Card className="rounded-2xl p-0">
                  <CardContent className="space-y-2 p-4">
                    <p className="text-xs text-muted-foreground">
                      Search Preview
                    </p>

                    <div className="space-y-1 rounded-xl border bg-muted/30 p-4">
                      <p className="line-clamp-1 text-sm text-green-700">
                        akilinovatech.com/blog/{formData.slug || "new-post"}
                      </p>

                      <h3 className="line-clamp-1 text-base font-semibold text-blue-700">
                        {formData.seoTitle ||
                          formData.title ||
                          "SEO title preview"}
                      </h3>

                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {formData.metaDescription ||
                          formData.excerpt ||
                          "Meta description preview will appear here."}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <InputGroup>
                  <FieldLabel
                    htmlFor="seoTitle"
                    tooltip="Custom title for search engines (optional)"
                  >
                    SEO Title
                  </FieldLabel>
                  <Input
                    id="seoTitle"
                    value={formData.seoTitle}
                    onChange={(e) =>
                      setFormData({ ...formData, seoTitle: e.target.value })
                    }
                    placeholder="Optimized title for search engines"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel
                    htmlFor="metaDescription"
                    tooltip="Description shown in search results"
                  >
                    Meta Description
                  </FieldLabel>
                  <Textarea
                    id="metaDescription"
                    value={formData.metaDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        metaDescription: e.target.value,
                      })
                    }
                    placeholder="A compelling description for search engines"
                    rows={3}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Recommended: 150–160 characters</span>
                    <span>{formData.metaDescription.length}/160</span>
                  </div>
                </InputGroup>

                <InputGroup>
                  <FieldLabel
                    htmlFor="canonicalUrl"
                    tooltip="Original URL if this content is republished"
                  >
                    Canonical URL
                  </FieldLabel>
                  <Input
                    id="canonicalUrl"
                    value={formData.canonicalUrl}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        canonicalUrl: e.target.value,
                      })
                    }
                    placeholder="https://example.com/original-post"
                    type="url"
                  />
                </InputGroup>

                <InputGroup>
                  <FieldLabel>Keywords</FieldLabel>
                  <div className="flex gap-2">
                    <Input
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                      placeholder="Add SEO keywords"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addKeyword();
                        }
                      }}
                    />
                    <Button type="button" onClick={addKeyword} size="sm">
                      <IconPlus size={18} />
                    </Button>
                  </div>
                  {formData.metaKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {formData.metaKeywords.map((keyword) => (
                        <Badge
                          key={keyword}
                          variant="outline"
                          className="flex items-center gap-1"
                        >
                          {keyword}
                          <button
                            type="button"
                            onClick={() => removeKeyword(keyword)}
                            className="ml-1 hover:text-red-600"
                          >
                            <IconX size={14} />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </InputGroup>
              </div>
            </CardSection>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="mt-0 space-y-6">
            <CardSection
              title="Post Settings"
              description="Control publishing, visibility, and reader interaction."
            >
              <div className="divide-y rounded-2xl border">
                <div className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <Label htmlFor="publishNow" className="font-medium">
                      Publish Now
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Make this post visible on the public blog.
                    </p>
                  </div>

                  <Checkbox
                    id="publishNow"
                    checked={formData.isPublished}
                    onCheckedChange={(checked) =>
                      setFormData({
                        ...formData,
                        isPublished: checked as boolean,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <Label htmlFor="featured" className="font-medium">
                      Feature this post
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Highlight this article in featured sections.
                    </p>
                  </div>

                  <Checkbox
                    id="featured"
                    checked={formData.isFeatured}
                    onCheckedChange={(checked) =>
                      setFormData({
                        ...formData,
                        isFeatured: checked as boolean,
                      })
                    }
                  />
                </div>

                <div className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <Label htmlFor="allowComments" className="font-medium">
                      Allow Comments
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Let readers comment on this post.
                    </p>
                  </div>

                  <Checkbox
                    id="allowComments"
                    checked={formData.allowComments}
                    onCheckedChange={(checked) =>
                      setFormData({
                        ...formData,
                        allowComments: checked as boolean,
                      })
                    }
                  />
                </div>
              </div>
            </CardSection>
          </TabsContent>
        </Tabs>
      </ScrollArea>

      <SheetFooter className="sticky bottom-0 border-t bg-background px-6 py-4">
        <div className="flex w-full items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Tab {["basic", "content", "seo", "settings"].indexOf(activeTab) + 1}{" "}
            of 4
          </p>

          <div className="flex gap-3">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>

            {activeTab !== "settings" ? (
              <Button
                type="button"
                onClick={() => {
                  const tabs = ["basic", "content", "seo", "settings"];
                  const nextIndex = tabs.indexOf(activeTab) + 1;
                  if (nextIndex < tabs.length) setActiveTab(tabs[nextIndex]);
                }}
              >
                Next
              </Button>
            ) : (
              <Button type="submit">{submitLabel}</Button>
            )}
          </div>
        </div>
      </SheetFooter>
    </form>
  );
}



const FieldLabel = ({
    htmlFor,
    children,
    required = false,
    tooltip,
  }: {
    htmlFor?: string;
    children: React.ReactNode;
    required?: boolean;
    tooltip?: string;
  }) => (
    <div className="flex items-center gap-1 mb-2">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {children} {required && <span className="text-red-500">*</span>}
      </Label>
      {tooltip && (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <IconInfoCircle
                size={14}
                className="text-muted-foreground cursor-help"
              />
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-xs">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );

  const InputGroup = ({
    children,
    className = "",
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <div className={`space-y-2 ${className}`}>{children}</div>;

  const CardSection = ({
    title,
    description,
    children,
    className = "",
  }: {
    title: string;
    description?: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <Card className={className}>
      <CardContent className="">
        <div className="space-y-1 mb-4">
          <h3 className="font-semibold text-base">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
        {children}
      </CardContent>
    </Card>
  );
