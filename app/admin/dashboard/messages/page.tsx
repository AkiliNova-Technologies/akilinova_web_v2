"use client";

import { useEffect, useMemo, useState } from "react";
import {
  IconArchive,
  IconInbox,
  IconMail,
  IconMailOpened,
  IconMessage,
  IconPlus,
  IconSearch,
  IconSend,
  IconTrash,
} from "@tabler/icons-react";

import Button from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { MessageDetailsSheet } from "@/components/crm/message-details-sheet";
import { useCrmMessages } from "@/hooks/use-crm-messages";
import { MessageFormSheet } from "@/components/crm/message-form-sheet";
import type { CRMMessage, MessagePayload } from "@/types/crm"
import DOMPurify from "isomorphic-dompurify";
import { EmailHtmlViewer } from "@/components/crm/email-html-viewer";
import { useLeads } from "@/hooks/use-leads";
import { useClients } from "@/hooks/use-clients";

function formatDate(
  value?: string | Date | null
) {
  if (!value) return ""

  return new Date(value).toLocaleDateString("en-UG", {
    month: "short",
    day: "numeric",
  })
}

function formatLabel(value?: string | null) {
  if (!value) return "-";
  return value.replaceAll("_", " ");
}

function getStatusClass(status?: string) {
  switch (status) {
    case "UNREAD":
      return "bg-blue-500/10 text-blue-700 border-blue-500/20";
    case "REPLIED":
      return "bg-green-500/10 text-green-700 border-green-500/20";
    case "ARCHIVED":
      return "bg-gray-500/10 text-gray-700 border-gray-500/20";
    default:
      return "bg-muted text-muted-foreground border-muted";
  }
}

export default function MessagesPage() {
  const { messages, loading, createMessage, updateMessage, deleteMessage } =
    useCrmMessages();

  const { leads } = useLeads();
  const { clients } = useClients();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFolder, setActiveFolder] = useState<
    "all" | "unread" | "inbound" | "outbound" | "internal" | "archived"
  >("all");
  
const [selectedMessage, setSelectedMessage] =
  useState<CRMMessage | null>(null)
  const [isViewSheetOpen, setIsViewSheetOpen] = useState(false);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const counts = useMemo(() => {
    return {
      all: messages.length,
      unread: messages.filter((message) => message.status === "UNREAD").length,
      inbound: messages.filter((message) => message.direction === "INBOUND")
        .length,
      outbound: messages.filter((message) => message.direction === "OUTBOUND")
        .length,
      internal: messages.filter(
        (message) => message.direction === "INTERNAL_NOTE",
      ).length,
      archived: messages.filter((message) => message.status === "ARCHIVED")
        .length,
    };
  }, [messages]);

  const filteredMessages = useMemo(() => {
    return messages.filter((message) => {
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        message.subject?.toLowerCase().includes(query) ||
        message.message?.toLowerCase().includes(query) ||
        message.senderName?.toLowerCase().includes(query) ||
        message.senderEmail?.toLowerCase().includes(query) ||
        message.senderPhone?.toLowerCase().includes(query) ||
        message.lead?.name?.toLowerCase().includes(query) ||
        message.client?.name?.toLowerCase().includes(query);

      const matchesFolder =
        activeFolder === "all" ||
        (activeFolder === "unread" && message.status === "UNREAD") ||
        (activeFolder === "inbound" && message.direction === "INBOUND") ||
        (activeFolder === "outbound" && message.direction === "OUTBOUND") ||
        (activeFolder === "internal" &&
          message.direction === "INTERNAL_NOTE") ||
        (activeFolder === "archived" && message.status === "ARCHIVED");

      return matchesSearch && matchesFolder;
    });
  }, [messages, searchQuery, activeFolder]);

  const selected = selectedMessage;

  // Automatically select and fetch full details for the first message on initial load
  useEffect(() => {
    if (filteredMessages.length > 0 && !selectedMessage) {
      handleOpenMessage(filteredMessages[0]);
    }
  }, [filteredMessages, selectedMessage]);

  // Clear the selection pane if folder routing or filters empty the list
  useEffect(() => {
    if (filteredMessages.length === 0) {
      setSelectedMessage(null);
    } else if (
      selectedMessage &&
      !filteredMessages.some((m) => m.id === selectedMessage.id)
    ) {
      // If the currently selected message is filtered out of the current view, switch to the first available match
      handleOpenMessage(filteredMessages[0]);
    }
  }, [activeFolder, searchQuery]);

  const sanitizedHtml = useMemo(() => {
    if (!selected) return "";
    return DOMPurify.sanitize(selected.htmlMessage || selected.message || "");
  }, [selected]);

  const folders = [
    {
      key: "all",
      label: "All Messages",
      icon: IconInbox,
      count: counts.all,
    },
    {
      key: "unread",
      label: "Unread",
      icon: IconMail,
      count: counts.unread,
    },
    {
      key: "inbound",
      label: "Inbound",
      icon: IconInbox,
      count: counts.inbound,
    },
    {
      key: "outbound",
      label: "Outbound",
      icon: IconSend,
      count: counts.outbound,
    },
    {
      key: "internal",
      label: "Internal Notes",
      icon: IconMessage,
      count: counts.internal,
    },
    {
      key: "archived",
      label: "Archived",
      icon: IconArchive,
      count: counts.archived,
    },
  ] as const;

  const handleCreateMessage = async (payload: MessagePayload) => {
    await createMessage(payload);
    setIsComposeOpen(false);
  };

  const handleOpenMessage = async (message: CRMMessage) => {
    setSelectedMessage(message);
    setLoadingDetail(true);

    try {
      const response = await fetch(`/api/admin/crm/messages/${message.id}`);
      if (response.ok) {
        const data = await response.json();

        setSelectedMessage(data.crmMessage || data.message);
      }
    } catch (error) {
      console.error(
        "Failed fetching un-truncated message content payload:",
        error,
      );
    } finally {
      setLoadingDetail(false);
    }

    if (message.status === "UNREAD") {
      await updateMessage(message.id, { status: "READ" });
    }
  };

  const handleArchive = async (message: CRMMessage) => {
    await updateMessage(message.id, { status: "ARCHIVED" });
  };

  const handleMarkReplied = async (message: CRMMessage) => {
    await updateMessage(message.id, { status: "REPLIED" });
  };

  const handleDelete = async (message: CRMMessage) => {
    if (confirm(`Delete this message? This action cannot be undone.`)) {
      await deleteMessage(message.id);
      setSelectedMessage(null);
    }
  };

  return (
    <>
      <div className="flex h-[calc(100vh-4rem)] flex-col bg-background p-4 md:p-6">
        <Card className="flex flex-1 flex-col overflow-hidden p-0 gap-0">
          {/* Dashboard Header Bar */}
          <div className="shrink-0 border-b px-6 py-4 bg-background">
            <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 tracking-tight">
                  Messages
                </h2>
                <p className="text-xs text-muted-foreground">
                  CRM inbox for contact messages, lead communication, client
                  threads, and Gmail execution hooks.
                </p>
              </div>
            </div>
          </div>

          {/* Core App View Panels */}
          <div className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-[240px_380px_1fr]">
            {/* Sidebar Folder Navigation */}
            <aside className="hidden flex-col border-r bg-muted/10 p-4 lg:flex min-h-0">
              <Button
                className="mb-4 w-full justify-start gap-2 text-sm font-medium"
                onClick={() => setIsComposeOpen(true)}>
                <IconPlus size={16} />
                Compose
              </Button>

              <ScrollArea className="flex-1 min-h-0 pr-1">
                <div className="space-y-1">
                  {folders.map((folder) => {
                    const Icon = folder.icon;
                    const active = activeFolder === folder.key;

                    return (
                      <button
                        key={folder.key}
                        type="button"
                        onClick={() => setActiveFolder(folder.key)}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}>
                        <span className="flex items-center gap-2.5">
                          <Icon
                            size={16}
                            className={
                              active ? "text-primary" : "text-muted-foreground"
                            }
                          />
                          {folder.label}
                        </span>

                        <Badge
                          variant={active ? "default" : "secondary"}
                          className="rounded-full px-2 text-[11px] h-5 min-w-5 flex items-center justify-center">
                          {folder.count}
                        </Badge>
                      </button>
                    );
                  })}
                </div>

                <Separator className="my-4" />

                <div className="rounded-xl border bg-background p-3 text-xs">
                  <p className="font-semibold text-foreground">
                    Gmail active pipe
                  </p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    Synchronizing background thread streams, email webhooks, and
                    communication pipelines seamlessly.
                  </p>
                </div>
              </ScrollArea>
            </aside>

            {/* Middle Mail Search & List View Panel */}
            <section className="flex flex-col border-r min-h-0 bg-background">
              <div className="shrink-0 border-b p-3 bg-background">
                <div className="relative">
                  <IconSearch
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={16}
                  />
                  <Input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search messages..."
                    className="pl-9 h-9 text-sm"
                  />
                </div>
              </div>

              {/* Independent scroll area for message items */}
              <ScrollArea className="flex-1 min-h-0">
                {loading ? (
                  <div className="p-4 text-xs font-medium text-muted-foreground">
                    Loading synchronized streams...
                  </div>
                ) : filteredMessages.length === 0 ? (
                  <div className="flex h-64 items-center justify-center p-6 text-center">
                    <div>
                      <IconMailOpened className="mx-auto mb-2 size-7 text-muted-foreground/70" />
                      <p className="text-sm font-medium text-foreground">
                        No records discovered
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Try altering target filter parameters.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y border-b">
                    {filteredMessages.map((message) => {
                      const active = selected?.id === message.id;
                      const unread = message.status === "UNREAD";

                      return (
                        <button
                          key={message.id}
                          type="button"
                          onClick={() => handleOpenMessage(message)}
                          className={`w-full p-4 text-left transition relative border-l-2 ${
                            active
                              ? "bg-muted/80 border-l-primary"
                              : "bg-background border-l-transparent hover:bg-muted/30"
                          }`}>
                          <div className="mb-1.5 flex items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <p
                                className={`truncate text-sm ${unread ? "font-bold text-foreground" : "font-medium text-muted-foreground"}`}>
                                {message.senderName ||
                                  message.senderEmail ||
                                  "Unknown"}
                              </p>
                              <p className="truncate text-[11px] font-medium text-muted-foreground/80 mt-0.5">
                                {message.lead?.name ||
                                  message.client?.name ||
                                  formatLabel(message.direction)}
                              </p>
                            </div>
                            <span className="shrink-0 text-xs text-muted-foreground whitespace-nowrap font-medium">
                              {formatDate(message.createdAt)}
                            </span>
                          </div>

                          <p
                            className={`line-clamp-1 text-sm tracking-tight ${unread ? "font-semibold text-foreground" : "text-muted-foreground font-medium"}`}>
                            {message.subject || "No subject"}
                          </p>

                          <p className="mt-1 line-clamp-2 text-xs leading-normal text-muted-foreground">
                            {message.message}
                          </p>

                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <Badge
                              variant="outline"
                              className={`text-[10px] px-2 h-4.5 rounded font-semibold border ${getStatusClass(message.status)}`}>
                              {formatLabel(message.status)}
                            </Badge>
                            <Badge
                              variant="secondary"
                              className="text-[10px] px-2 h-4.5 rounded font-medium">
                              {formatLabel(message.direction)}
                            </Badge>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </ScrollArea>
            </section>

            {/* Right Reading View Panel */}
            <section className="hidden min-w-0 lg:flex flex-col bg-muted/5">
              {selected ? (
                <div className="flex flex-1 flex-col min-h-0">
                  {/* Subject Details Header */}
                  <div className="shrink-0 border-b p-6 bg-background">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <Badge
                        variant="outline"
                        className={`text-xs px-2 h-5 font-semibold ${getStatusClass(selected.status)}`}>
                        {formatLabel(selected.status)}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="text-xs px-2 h-5 font-medium">
                        {formatLabel(selected.direction)}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                      {selected.subject || "No subject header available"}
                    </h3>

                    <p className="mt-1.5 text-xs text-muted-foreground font-medium">
                      From{" "}
                      <span className="font-semibold text-foreground">
                        {selected.senderName || "Unknown Contact"}
                      </span>{" "}
                      &lt;{selected.senderEmail || "No Address"}&gt; on{" "}
                      {new Date(selected.createdAt).toLocaleString("en-UG")}
                    </p>
                  </div>

                  {/* Independent Full Content Area Body Box */}
                  <ScrollArea className="flex-1 min-h-0 bg-background max-h-[calc(100vh-24.5rem)]">
                    <div className="space-y-6 p-6">
                      {loadingDetail && !selected.htmlMessage ? (
                        <div className="flex flex-col gap-2.5 p-5 animate-pulse rounded-xl border bg-muted/10">
                          <div className="h-4 bg-muted-foreground/20 rounded w-1/4"></div>
                          <div className="h-4 bg-muted-foreground/15 rounded w-full"></div>
                          <div className="h-4 bg-muted-foreground/15 rounded w-5/6"></div>
                        </div>
                      ) : (
                        /* Rich Content Viewer Panel */
                        <div className="rounded-xl border bg-background p-5">
                          <EmailHtmlViewer
                            rawContent={
                              selected.htmlMessage || selected.message || ""
                            }
                          />
                        </div>
                      )}

                      {/* Associated Customer Profile Links Metadata Map */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border bg-background p-3.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Sender Email
                          </p>
                          <p className="truncate text-sm font-medium text-foreground mt-0.5">
                            {selected.senderEmail || "-"}
                          </p>
                        </div>
                        <div className="rounded-xl border bg-background p-3.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Sender Phone
                          </p>
                          <p className="text-sm font-medium text-foreground mt-0.5">
                            {selected.senderPhone || "-"}
                          </p>
                        </div>
                        <div className="rounded-xl border bg-background p-3.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Linked CRM Lead
                          </p>
                          <p className="text-sm font-medium text-primary mt-0.5 font-medium">
                            {selected.lead?.name || "Unlinked"}
                          </p>
                        </div>
                        <div className="rounded-xl border bg-background p-3.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                            Linked CRM Client
                          </p>
                          <p className="text-sm font-medium text-primary mt-0.5 font-medium">
                            {selected.client?.name || "Unlinked"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollArea>

                  {/* Fixed Control Footer Bar Actions Panel */}
                  <div className="shrink-0 flex items-center justify-between border-t p-4 bg-background">
                    <Button
                      type="button"
                      variant="outline"
                      className="text-xs h-9 font-medium"
                      onClick={() => {
                        setSelectedMessage(selected);
                        setIsViewSheetOpen(true);
                      }}>
                      View Full Details
                    </Button>

                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        className="text-xs h-9 font-medium"
                        onClick={() => handleMarkReplied(selected)}>
                        Mark Replied
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        className="text-xs h-9 font-medium"
                        onClick={() => handleArchive(selected)}>
                        Archive
                      </Button>

                      <Button
                        type="button"
                        variant="outline"
                        className="h-9 w-9 p-0 text-destructive hover:bg-destructive/5 border-destructive/20"
                        onClick={() => handleDelete(selected)}>
                        <IconTrash size={16} />
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center p-6 text-center">
                  <div>
                    <IconMailOpened className="mx-auto mb-2 size-8 text-muted-foreground/60" />
                    <p className="font-semibold text-foreground text-sm">
                      Select a conversation entry
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Choose a feed record from the left index column grid list
                      to preview context metrics.
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>
        </Card>
      </div>

      <MessageFormSheet
        open={isComposeOpen}
        onOpenChange={setIsComposeOpen}
        leads={leads}
        clients={clients}
        onSubmit={handleCreateMessage}
      />

      <MessageDetailsSheet
        open={isViewSheetOpen}
        onOpenChange={setIsViewSheetOpen}
        message={selectedMessage}
        onEdit={(message) => {
          setSelectedMessage(message);
        }}
      />
    </>
  );
}
