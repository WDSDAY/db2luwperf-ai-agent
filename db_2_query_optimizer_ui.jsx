import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function DB2QueryOptimizer() {
  const [platform, setPlatform] = useState("LUW");
  const [query, setQuery] = useState("");
  const [optimizedQuery, setOptimizedQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setOptimizedQuery("");
    try {
      const res = await fetch("/api/optimize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ platform, query }),
      });
      const data = await res.json();
      setOptimizedQuery(data.optimizedQuery);
    } catch (err) {
      setOptimizedQuery("Error optimizing query. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <Card>
        <CardContent className="space-y-4">
          <h2 className="text-xl font-bold">DB2 Query Optimizer</h2>
          <RadioGroup defaultValue="LUW" onValueChange={setPlatform}>
            <div className="flex items-center space-x-4">
              <RadioGroupItem value="LUW" /> <label>Linux/Unix/Windows</label>
              <RadioGroupItem value="zOS" /> <label>Mainframe (z/OS)</label>
            </div>
          </RadioGroup>
          <Textarea
            placeholder="Paste your slow DB2 query here..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-[150px]"
          />
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Optimizing..." : "Optimize Query"}
          </Button>
          {optimizedQuery && (
            <div>
              <h3 className="text-lg font-semibold">Optimized Query:</h3>
              <pre className="bg-gray-100 p-2 rounded text-sm overflow-x-auto">
                {optimizedQuery}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
} 
