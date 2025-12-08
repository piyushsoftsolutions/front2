import { useState, useMemo } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import {
  Search,
  BookOpen,
  HelpCircle,
  Wrench,
  BookMarked,
  List,
  ExternalLink,
  ChevronRight,
  Lightbulb,
  AlertCircle,
  CheckCircle,
  Clock,
  MessageSquare,
  Phone,
  Mail,
  Video,
  Bot,
} from "lucide-react";

// Import documentation data
import { featureCategories, features } from "../data/helpData/features";
import { workflowCategories, workflows } from "../data/helpData/workflows";
import { faqCategories, faqs } from "../data/helpData/faqs";
import { troubleshootingCategories, troubleshooting } from "../data/helpData/troubleshooting";
import { glossaryTerms } from "../data/helpData/glossary";

interface HelpCenterProps {
  defaultTab?: string;
  defaultSearch?: string;
  context?: string; // For contextual help from specific module
}

export function HelpCenter({ defaultTab = "faq", defaultSearch = "", context }: HelpCenterProps) {
  const [searchQuery, setSearchQuery] = useState(defaultSearch);
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [selectedWorkflow, setSelectedWorkflow] = useState<any>(null);
  const [selectedIssue, setSelectedIssue] = useState<any>(null);
  const [selectedFeature, setSelectedFeature] = useState<any>(null);
  const [selectedFAQ, setSelectedFAQ] = useState<any>(null);

  // Search across all content
  const searchResults = useMemo(() => {
    if (!searchQuery || searchQuery.length < 2) return null;

    const query = searchQuery.toLowerCase();
    const results: any = {
      features: [],
      workflows: [],
      faqs: [],
      troubleshooting: [],
      glossary: [],
    };

    // Search features
    features.forEach((feature) => {
      if (
        feature.title.toLowerCase().includes(query) ||
        feature.description.toLowerCase().includes(query) ||
        feature.content.toLowerCase().includes(query)
      ) {
        results.features.push(feature);
      }
    });

    // Search workflows
    workflows.forEach((workflow) => {
      if (
        workflow.title.toLowerCase().includes(query) ||
        workflow.description.toLowerCase().includes(query) ||
        workflow.steps.some((step) => step.toLowerCase().includes(query))
      ) {
        results.workflows.push(workflow);
      }
    });

    // Search FAQs
    faqs.forEach((faq) => {
      if (
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
      ) {
        results.faqs.push(faq);
      }
    });

    // Search troubleshooting
    troubleshooting.forEach((issue) => {
      if (
        issue.error.toLowerCase().includes(query) ||
        issue.cause.toLowerCase().includes(query) ||
        issue.solutions.some((sol) => sol.toLowerCase().includes(query))
      ) {
        results.troubleshooting.push(issue);
      }
    });

    // Search glossary
    glossaryTerms.forEach((term) => {
      if (
        term.term.toLowerCase().includes(query) ||
        term.definition.toLowerCase().includes(query)
      ) {
        results.glossary.push(term);
      }
    });

    return results;
  }, [searchQuery]);

  // Calculate total results
  const totalResults = searchResults
    ? Object.values(searchResults).reduce((sum: number, arr: any) => sum + arr.length, 0)
    : 0;

  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <HelpCircle className="h-10 w-10 text-orange-600" />
          <h1 className="text-3xl">Help Center</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Find answers, learn workflows, troubleshoot issues, and master your accounting ERP system
        </p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search for help, FAQs, features, troubleshooting..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 h-12 text-base"
            />
          </div>
          {searchQuery && totalResults > 0 && (
            <div className="mt-2 text-sm text-muted-foreground">
              Found {totalResults} result{totalResults !== 1 ? "s" : ""} for "{searchQuery}"
            </div>
          )}
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchQuery && searchResults && totalResults > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Search Results</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="space-y-6">
                {/* FAQs Results */}
                {searchResults.faqs.length > 0 && (
                  <div>
                    <h3 className="flex items-center space-x-2 mb-3">
                      <HelpCircle className="h-5 w-5 text-blue-600" />
                      <span>FAQs ({searchResults.faqs.length})</span>
                    </h3>
                    <div className="space-y-3">
                      {searchResults.faqs.slice(0, 5).map((faq: any, index: number) => (
                        <Card key={index} className="hover:border-orange-300 cursor-pointer">
                          <CardContent className="pt-4">
                            <h4 className="font-medium mb-2">{faq.question}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {faq.answer}
                            </p>
                            <Button
                              variant="link"
                              size="sm"
                              className="px-0 mt-2"
                              onClick={() => {
                                setSelectedFAQ(faq);
                                setActiveTab("faq");
                              }}
                            >
                              Read full answer
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Troubleshooting Results */}
                {searchResults.troubleshooting.length > 0 && (
                  <div>
                    <h3 className="flex items-center space-x-2 mb-3">
                      <Wrench className="h-5 w-5 text-red-600" />
                      <span>Troubleshooting ({searchResults.troubleshooting.length})</span>
                    </h3>
                    <div className="space-y-3">
                      {searchResults.troubleshooting.slice(0, 5).map((issue: any, index: number) => (
                        <Card key={index} className="hover:border-orange-300 cursor-pointer border-red-100">
                          <CardContent className="pt-4">
                            <div className="flex items-start space-x-2 mb-2">
                              <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                              <h4 className="font-medium">{issue.error}</h4>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              <span className="font-medium">Cause:</span> {issue.cause}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {issue.solutions.length} solution{issue.solutions.length !== 1 ? "s" : ""} available
                            </p>
                            <Button
                              variant="link"
                              size="sm"
                              className="px-0 mt-2"
                              onClick={() => {
                                setSelectedIssue(issue);
                                setActiveTab("troubleshooting");
                              }}
                            >
                              View solutions
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Workflows Results */}
                {searchResults.workflows.length > 0 && (
                  <div>
                    <h3 className="flex items-center space-x-2 mb-3">
                      <List className="h-5 w-5 text-green-600" />
                      <span>Workflows ({searchResults.workflows.length})</span>
                    </h3>
                    <div className="space-y-3">
                      {searchResults.workflows.slice(0, 5).map((workflow: any, index: number) => (
                        <Card key={index} className="hover:border-orange-300 cursor-pointer">
                          <CardContent className="pt-4">
                            <h4 className="font-medium mb-2">{workflow.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{workflow.description}</p>
                            <Badge variant="outline">{workflow.steps.length} steps</Badge>
                            <Button
                              variant="link"
                              size="sm"
                              className="px-0 mt-2 ml-2"
                              onClick={() => {
                                setSelectedWorkflow(workflow);
                                setActiveTab("workflows");
                              }}
                            >
                              View workflow
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Glossary Results */}
                {searchResults.glossary.length > 0 && (
                  <div>
                    <h3 className="flex items-center space-x-2 mb-3">
                      <BookMarked className="h-5 w-5 text-purple-600" />
                      <span>Glossary ({searchResults.glossary.length})</span>
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {searchResults.glossary.slice(0, 6).map((term: any, index: number) => (
                        <Card key={index} className="hover:border-orange-300">
                          <CardContent className="pt-4">
                            <h4 className="font-medium text-orange-700 mb-1">{term.term}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {term.definition}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features Results */}
                {searchResults.features.length > 0 && (
                  <div>
                    <h3 className="flex items-center space-x-2 mb-3">
                      <BookOpen className="h-5 w-5 text-orange-600" />
                      <span>Features ({searchResults.features.length})</span>
                    </h3>
                    <div className="space-y-3">
                      {searchResults.features.slice(0, 5).map((feature: any, index: number) => (
                        <Card key={index} className="hover:border-orange-300 cursor-pointer">
                          <CardContent className="pt-4">
                            <h4 className="font-medium mb-2">{feature.title}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {feature.description}
                            </p>
                            <Button
                              variant="link"
                              size="sm"
                              className="px-0 mt-2"
                              onClick={() => {
                                setSelectedFeature(feature);
                                setActiveTab("features");
                              }}
                            >
                              Learn more
                              <ChevronRight className="h-4 w-4 ml-1" />
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* No search or no results - show main content */}
      {(!searchQuery || totalResults === 0) && (
        <>
          {/* Quick Access Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card
              className="cursor-pointer hover:border-orange-400 hover:shadow-md transition-all"
              onClick={() => setActiveTab("faq")}
            >
              <CardContent className="pt-6 text-center">
                <HelpCircle className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                <h3 className="font-medium mb-2">FAQs</h3>
                <p className="text-sm text-muted-foreground">
                  65+ frequently asked questions
                </p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:border-orange-400 hover:shadow-md transition-all"
              onClick={() => setActiveTab("troubleshooting")}
            >
              <CardContent className="pt-6 text-center">
                <Wrench className="h-12 w-12 text-red-600 mx-auto mb-3" />
                <h3 className="font-medium mb-2">Troubleshooting</h3>
                <p className="text-sm text-muted-foreground">
                  Fix errors and resolve issues
                </p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:border-orange-400 hover:shadow-md transition-all"
              onClick={() => setActiveTab("workflows")}
            >
              <CardContent className="pt-6 text-center">
                <List className="h-12 w-12 text-green-600 mx-auto mb-3" />
                <h3 className="font-medium mb-2">Workflows</h3>
                <p className="text-sm text-muted-foreground">
                  Step-by-step guides
                </p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:border-orange-400 hover:shadow-md transition-all"
              onClick={() => setActiveTab("glossary")}
            >
              <CardContent className="pt-6 text-center">
                <BookMarked className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                <h3 className="font-medium mb-2">Glossary</h3>
                <p className="text-sm text-muted-foreground">
                  200+ accounting terms
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Tabs Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="faq" className="flex items-center space-x-2">
                <HelpCircle className="h-4 w-4" />
                <span>FAQs</span>
              </TabsTrigger>
              <TabsTrigger value="troubleshooting" className="flex items-center space-x-2">
                <Wrench className="h-4 w-4" />
                <span>Troubleshooting</span>
              </TabsTrigger>
              <TabsTrigger value="workflows" className="flex items-center space-x-2">
                <List className="h-4 w-4" />
                <span>Workflows</span>
              </TabsTrigger>
              <TabsTrigger value="glossary" className="flex items-center space-x-2">
                <BookMarked className="h-4 w-4" />
                <span>Glossary</span>
              </TabsTrigger>
              <TabsTrigger value="features" className="flex items-center space-x-2">
                <BookOpen className="h-4 w-4" />
                <span>Features</span>
              </TabsTrigger>
            </TabsList>

            {/* FAQs Tab */}
            <TabsContent value="faq">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <HelpCircle className="h-6 w-6 text-blue-600" />
                    <span>Frequently Asked Questions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {faqCategories.map((category) => (
                      <div key={category}>
                        <h3 className="font-medium text-lg mb-3 text-orange-700">{category}</h3>
                        <div className="space-y-3">
                          {faqs
                            .filter((faq) => faq.category === category)
                            .map((faq, index) => (
                              <Card key={index} className="border-l-4 border-l-blue-400 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedFAQ(faq)}>
                                <CardContent className="pt-4">
                                  <h4 className="font-medium mb-2 flex items-start">
                                    <span className="text-blue-600 mr-2">Q:</span>
                                    {faq.question}
                                  </h4>
                                  <div className="ml-6 text-sm text-muted-foreground whitespace-pre-line line-clamp-2">
                                    <span className="font-medium">A:</span> {faq.answer}
                                  </div>
                                  {faq.answer.length > 100 && (
                                    <Button variant="link" size="sm" className="px-0 ml-6 mt-2">
                                      Read full answer
                                      <ChevronRight className="h-4 w-4 ml-1" />
                                    </Button>
                                  )}
                                  {faq.relatedLinks && faq.relatedLinks.length > 0 && (
                                    <div className="ml-6 mt-2 flex flex-wrap gap-2">
                                      {faq.relatedLinks.map((link, i) => (
                                        <Badge key={i} variant="outline" className="text-xs">
                                          {link}
                                        </Badge>
                                      ))}
                                    </div>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Troubleshooting Tab */}
            <TabsContent value="troubleshooting">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Wrench className="h-6 w-6 text-red-600" />
                    <span>Troubleshooting Guide</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {troubleshootingCategories.map((category) => (
                      <div key={category}>
                        <h3 className="font-medium text-lg mb-3 text-orange-700">{category}</h3>
                        <div className="space-y-4">
                          {troubleshooting
                            .filter((issue) => issue.category === category)
                            .map((issue, index) => (
                              <Card key={index} className="border-l-4 border-l-red-400 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedIssue(issue)}>
                                <CardContent className="pt-4">
                                  <div className="flex items-start space-x-2 mb-3">
                                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                                    <div className="flex-1">
                                      <h4 className="font-medium mb-1">{issue.error}</h4>
                                      <p className="text-sm text-muted-foreground">
                                        <span className="font-medium">Cause:</span> {issue.cause}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="ml-7">
                                    <p className="font-medium text-sm mb-2 text-green-700">
                                      Solutions:
                                    </p>
                                    <ul className="space-y-1">
                                      {issue.solutions.slice(0, 2).map((solution, i) => (
                                        <li key={i} className="flex items-start text-sm">
                                          <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                          <span>{solution}</span>
                                        </li>
                                      ))}
                                      {issue.solutions.length > 2 && (
                                        <li>
                                          <Button variant="link" size="sm" className="px-0 h-auto py-0">
                                            View all {issue.solutions.length} solutions
                                            <ChevronRight className="h-4 w-4 ml-1" />
                                          </Button>
                                        </li>
                                      )}
                                    </ul>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Workflows Tab */}
            <TabsContent value="workflows">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <List className="h-6 w-6 text-green-600" />
                    <span>Step-by-Step Workflows</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {workflowCategories.map((category) => (
                      <div key={category}>
                        <h3 className="font-medium text-lg mb-3 text-orange-700">{category}</h3>
                        <div className="space-y-4">
                          {workflows
                            .filter((workflow) => workflow.category === category)
                            .map((workflow, index) => (
                              <Card key={index} className="border-l-4 border-l-green-400 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedWorkflow(workflow)}>
                                <CardContent className="pt-4">
                                  <div className="flex items-start justify-between mb-2">
                                    <h4 className="font-medium">{workflow.title}</h4>
                                    <Badge variant="outline" className="ml-2">
                                      <Clock className="h-3 w-3 mr-1" />
                                      {workflow.estimatedTime}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground mb-3">
                                    {workflow.description}
                                  </p>
                                  <div className="space-y-2">
                                    {workflow.steps.slice(0, 3).map((step, i) => (
                                      <div key={i} className="flex items-start text-sm">
                                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-medium mr-2">
                                          {i + 1}
                                        </div>
                                        <span className="pt-0.5">{step}</span>
                                      </div>
                                    ))}
                                    {workflow.steps.length > 3 && (
                                      <Button variant="link" size="sm" className="px-0">
                                        View all {workflow.steps.length} steps
                                        <ChevronRight className="h-4 w-4 ml-1" />
                                      </Button>
                                    )}
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Glossary Tab */}
            <TabsContent value="glossary">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookMarked className="h-6 w-6 text-purple-600" />
                    <span>Accounting Glossary</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {glossaryTerms.map((term, index) => (
                      <Card key={index} className="hover:border-orange-300">
                        <CardContent className="pt-4">
                          <h4 className="font-medium text-orange-700 mb-2">{term.term}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{term.definition}</p>
                          {term.example && (
                            <div className="text-xs bg-amber-50 p-2 rounded border border-amber-200">
                              <span className="font-medium">Example:</span> {term.example}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Features Tab */}
            <TabsContent value="features">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-6 w-6 text-orange-600" />
                    <span>Feature Descriptions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {featureCategories.map((category) => (
                      <div key={category}>
                        <h3 className="font-medium text-lg mb-3 text-orange-700">{category}</h3>
                        <div className="space-y-3">
                          {features
                            .filter((feature) => feature.category === category)
                            .map((feature, index) => (
                              <Card key={index} className="hover:border-orange-300 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedFeature(feature)}>
                                <CardContent className="pt-4">
                                  <h4 className="font-medium mb-2">{feature.title}</h4>
                                  <p className="text-sm text-muted-foreground mb-2">
                                    {feature.description}
                                  </p>
                                  <div className="text-sm whitespace-pre-line line-clamp-3">
                                    {feature.content}
                                  </div>
                                  {feature.content.length > 150 && (
                                    <Button variant="link" size="sm" className="px-0 mt-2">
                                      Read full details
                                      <ChevronRight className="h-4 w-4 ml-1" />
                                    </Button>
                                  )}
                                </CardContent>
                              </Card>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Contact Support */}
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-6 w-6 text-orange-600" />
                <span>Still Need Help?</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Can't find what you're looking for? Our support team is here to help!
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="text-sm font-medium">Email Support</p>
                    <p className="text-sm text-muted-foreground">support@yourcompany.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="text-sm font-medium">Phone Support</p>
                    <p className="text-sm text-muted-foreground">+91-XXXXXXXXXX</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Video className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="text-sm font-medium">Video Tutorials</p>
                    <p className="text-sm text-muted-foreground">Coming Soon</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Bot className="h-5 w-5 text-orange-600" />
                  <div>
                    <p className="text-sm font-medium">Chatbot Support</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Workflow Detail Modal */}
      <Dialog open={!!selectedWorkflow} onOpenChange={() => setSelectedWorkflow(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <List className="h-5 w-5 text-green-600" />
              {selectedWorkflow?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedWorkflow?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedWorkflow && (
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-2 pb-2">
                <Badge variant="outline">
                  <Clock className="h-3 w-3 mr-1" />
                  {selectedWorkflow.estimatedTime}
                </Badge>
                <Badge variant="outline">
                  {selectedWorkflow.steps.length} steps
                </Badge>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h4 className="font-semibold">Step-by-Step Instructions:</h4>
                {selectedWorkflow.steps.map((step: string, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-semibold">
                      {i + 1}
                    </div>
                    <div className="flex-1 pt-1">
                      <p className="text-sm leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>

              {selectedWorkflow.tips && (
                <>
                  <Separator />
                  <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-5 w-5 text-amber-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-amber-900 mb-1">Pro Tips:</p>
                        <p className="text-sm text-amber-800">{selectedWorkflow.tips}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setSelectedWorkflow(null)}>
                  Close
                </Button>
                <Button onClick={() => window.print()}>
                  Print Workflow
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Troubleshooting Solutions Modal */}
      <Dialog open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              {selectedIssue?.error}
            </DialogTitle>
            <DialogDescription>
              Detailed solutions to resolve this issue
            </DialogDescription>
          </DialogHeader>
          {selectedIssue && (
            <div className="space-y-4 pt-4">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="text-sm">
                  <span className="font-semibold text-red-900">Cause: </span>
                  <span className="text-red-800">{selectedIssue.cause}</span>
                </p>
              </div>

              <Separator />

              <div className="space-y-3">
                <h4 className="font-semibold text-green-700 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Solutions:
                </h4>
                {selectedIssue.solutions.map((solution: string, i: number) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-semibold">
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-green-900 leading-relaxed">{solution}</p>
                    </div>
                  </div>
                ))}
              </div>

              {selectedIssue.prevention && (
                <>
                  <Separator />
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900 mb-1">Prevention Tips:</p>
                        <p className="text-sm text-blue-800">{selectedIssue.prevention}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setSelectedIssue(null)}>
                  Close
                </Button>
                <Button onClick={() => window.print()}>
                  Print Solutions
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Feature Details Modal */}
      <Dialog open={!!selectedFeature} onOpenChange={() => setSelectedFeature(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-orange-600" />
              {selectedFeature?.title}
            </DialogTitle>
            <DialogDescription>
              {selectedFeature?.description}
            </DialogDescription>
          </DialogHeader>
          {selectedFeature && (
            <div className="space-y-4 pt-4">
              <Separator />
              
              <div className="prose prose-sm max-w-none">
                <div className="whitespace-pre-line text-sm leading-relaxed">
                  {selectedFeature.content}
                </div>
              </div>

              {selectedFeature.category && (
                <div className="flex items-center gap-2 pt-2">
                  <Badge variant="outline" className="text-orange-700 border-orange-300">
                    {selectedFeature.category}
                  </Badge>
                </div>
              )}

              <Separator />

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2">
                  <Lightbulb className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900 mb-1">Need More Help?</p>
                    <p className="text-sm text-blue-800">
                      Check the Workflows tab for step-by-step guides on using this feature, or search for related topics.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setSelectedFeature(null)}>
                  Close
                </Button>
                <Button onClick={() => window.print()}>
                  Print Feature Guide
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* FAQ Details Modal */}
      <Dialog open={!!selectedFAQ} onOpenChange={() => setSelectedFAQ(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-600" />
              Question
            </DialogTitle>
            <DialogDescription>
              {selectedFAQ?.category ? `Category: ${selectedFAQ.category}` : 'Frequently Asked Question'}
            </DialogDescription>
          </DialogHeader>
          {selectedFAQ && (
            <div className="space-y-4 pt-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="font-medium text-blue-900">
                  {selectedFAQ.question}
                </p>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3 text-green-700">Answer:</h4>
                <div className="text-sm leading-relaxed whitespace-pre-line">
                  {selectedFAQ.answer}
                </div>
              </div>

              {selectedFAQ.relatedLinks && selectedFAQ.relatedLinks.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Related Topics:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedFAQ.relatedLinks.map((link: string, i: number) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {link}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {selectedFAQ.category && (
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-blue-700 border-blue-300">
                    {selectedFAQ.category}
                  </Badge>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setSelectedFAQ(null)}>
                  Close
                </Button>
                <Button onClick={() => window.print()}>
                  Print
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}