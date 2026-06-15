Feature: Jira-driven smoke automation
  This feature is generated per Jira card before execution.

  Scenario: Validate sample smoke flow
    Given I open the sample page
    Then I should see the page heading
    And Jira acceptance criteria should be documented
      """
      - Placeholder acceptance criterion
      """
